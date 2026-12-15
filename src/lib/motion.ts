// CSS time values can use either seconds or milliseconds. Web Animations always takes milliseconds.
export function motionDuration(style: CSSStyleDeclaration, name: 'slide' | 'open' | 'reveal') {
  const value = style.getPropertyValue(`--motion-${name}`).trim();
  return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);
}
