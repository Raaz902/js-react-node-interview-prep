function createCounter(start = 0) {
  let count = start; // private: only the closures below can see it
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
    reset: () => (count = start),
  };
}

function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) {
      cache.set(key, fn.apply(this, args));
    }
    return cache.get(key);
  };
}

module.exports = { createCounter, once, memoize };
