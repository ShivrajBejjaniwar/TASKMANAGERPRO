// Session 9: Throttling
// Ensures `fn` runs at most once every `limit` ms.
export function throttle(fn, limit = 300) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn(...args);
      waiting = true;
      setTimeout(() => (waiting = false), limit);
    }
  };
}
