function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}

function compose(...fns) {
  return (input) => fns.reduceRight((acc, f) => f(acc), input);
}

function pipe(...fns) {
  return (input) => fns.reduce((acc, f) => f(acc), input);
}

function debounce(fn, wait) {
  let timer = null;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn.apply(this, args); // arrow keeps `this` of the last call
    }, wait);
  }
  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
  };
  return debounced;
}

function throttle(fn, wait) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => {
      waiting = false;
    }, wait);
  };
}

module.exports = { curry, compose, pipe, debounce, throttle };
