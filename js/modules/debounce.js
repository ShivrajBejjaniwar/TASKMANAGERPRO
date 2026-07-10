// Session 9: Debouncing
// Delays running `fn` until `delay` ms have passed without another call.
export function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}
