export function bindCopy(button: HTMLButtonElement, text: () => string, fallback: string) {
  const label = button.querySelector('[aria-live]')!;
  const initial = label.textContent;
  let reset: number;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text());
      label.textContent = '已复制';
    } catch {
      label.textContent = fallback;
    }
    window.clearTimeout(reset);
    reset = window.setTimeout(() => {
      label.textContent = initial;
    }, 2200);
  });
}
