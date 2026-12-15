// CSS handles both the timing and the spring. Observe only when play-once is unavailable.
const nativeReveal = getComputedStyle(document.documentElement).getPropertyValue('--native-reveal');
const observer =
  !nativeReveal && 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries, observer) => {
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            target.setAttribute('data-arrival', 'running');
            observer.unobserve(target);
          }
        },
        // Account for the initial downward translation of the largest cards.
        { rootMargin: '46px 0px' },
      )
    : null;

export function observeReveals(elements: Iterable<Element>) {
  if (!observer) return;
  for (const element of elements) {
    element.setAttribute('data-arrival', 'pending');
    observer.observe(element);
  }
}
