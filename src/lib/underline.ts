// Both ends travel together, with a faster leading edge. Sample the two springs once.
function springFrames(damping: number) {
  return Array.from({ length: 57 }, (_, i) => {
    const t = i / 56;
    const spring = (speed: number) => {
      const x = speed * t;
      return t === 1 ? 1 : 1 - Math.exp(-damping * x) * (Math.cos(x) + damping * Math.sin(x));
    };
    return { front: spring(11), back: spring(7.5) };
  });
}
const navigation = springFrames(0.73);
const feedback = springFrames(0.61);

// Bound the stretch on long jumps. Both ends start exactly at the interrupted shape.
function travelFrames(
  frames: typeof navigation,
  from: Pick<DOMRect, 'x' | 'width'>,
  to: Pick<DOMRect, 'x' | 'width'>,
) {
  const dx = from.x - to.x;
  const dw = from.width - to.width;
  const travel = Math.min(110, Math.abs(dx));
  return frames.map(({ front, back }) => {
    const stretch = travel * (front - back);
    const x = to.x + dx * (1 - front) + (dx < 0 ? -stretch : 0);
    const width = to.width + dw * (1 - back) + stretch;
    return { x, width };
  });
}

// Cross-document snapshots scale about the centre, while the live line scales from its left.
export function springNavigation() {
  const effect = document
    .getAnimations()
    .map((a) => a.effect)
    .find(
      (e): e is KeyframeEffect =>
        e instanceof KeyframeEffect && e.pseudoElement === '::view-transition-group(nav-underline)',
    );
  if (!effect) return;
  const pair = effect.getKeyframes();
  if (pair.length !== 2 || pair.some((k) => !k.transform || !k.width)) return;
  const [from, to] = pair.map((k) => {
    const m = new DOMMatrixReadOnly(String(k.transform));
    const w = parseFloat(String(k.width));
    return { x: m.e + ((1 - m.a) * w) / 2, width: w * m.a, y: m.f };
  });
  if (!from.width || !to.width) return;
  effect.setKeyframes(
    travelFrames(navigation, from, to).map(({ x, width }, i) => {
      // The compact mast sits a few pixels higher after scrolling.
      const y = from.y + (to.y - from.y) * navigation[i].back;
      return { width: width + 'px', transform: 'translate(' + x + 'px,' + y + 'px)' };
    }),
  );
  effect.updateTiming({ easing: 'linear' });
}

export function underline(track: HTMLElement, initial: HTMLElement | null) {
  const marker = track.querySelector<HTMLElement>('.marker')!;
  let current = initial;
  let animation: Animation | undefined;

  function place(target: HTMLElement | null, animate = true) {
    if (animate && target === current) return;
    const old = marker.getBoundingClientRect();
    current = target;
    animation?.cancel();
    marker.hidden = !target;
    if (!target) return;
    const box = target.getBoundingClientRect();
    if (!box.width) return;
    const left = box.x - marker.parentElement!.getBoundingClientRect().x;
    marker.style.left = `${left}px`;
    marker.style.width = `${box.width}px`;
    if (!animate || !old.width) return;
    if (Math.abs(old.x - box.x) < 0.1 && Math.abs(old.width - box.width) < 0.1) return;
    animation = marker.animate(
      travelFrames(feedback, old, box).map(({ x, width }) => ({
        transform: 'translateX(' + (x - box.x) + 'px) scaleX(' + width / box.width + ')',
      })),
      { duration: 500 },
    );
  }

  place(initial, false);
  const resize = new ResizeObserver(() => place(current, false));
  resize.observe(track);
  for (const slot of track.querySelectorAll<HTMLElement>(':scope > :not(.marker)'))
    resize.observe(slot);
  return place;
}
