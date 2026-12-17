/**
 * 1. createCounter(start = 0)
 *
 * Return an object with methods:
 *   increment() -> adds 1, returns the new value
 *   decrement() -> subtracts 1, returns the new value
 *   value()     -> returns the current value
 *   reset()     -> sets the value back to `start`, returns it
 *
 * The count must be PRIVATE (not a property on the returned object).
 * Two counters must not share state.
 *
 *   const c = createCounter(5);
 *   c.increment(); // 6
 *   c.count;       // undefined
 */
function createCounter(start = 0) {

  let count = start; // private: only the closures below can see it
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
    reset: () => (count = start),
  };
  throw new Error('Not implemented');
}

/**
 * 2. once(fn)
 *
 * Return a function that calls `fn` only the first time it is called.
 * Every later call returns the result of that first call.
 * Keep `this` and the arguments of the first call.
 *
 *   const init = once((x) => x * 2);
 *   init(5);   // 10
 *   init(100); // 10 (fn is not called again)
 */
function once(fn) {
 let isCalled = false;
 let result;

 return function(...args) {
   if (!isCalled) {
     isCalled = true;
     result = fn.apply(this, args);
   }
   return result;
 };
  throw new Error('Not implemented');
}

/**
 * 3. memoize(fn)
 *
 * Return a function that caches results by its arguments.
 * Calling it again with the same arguments returns the cached value
 * without calling `fn`. Different arguments call `fn`.
 * Hint: JSON.stringify(args) works as a cache key for simple values.
 *
 *   const slowSquare = (n) => n * n;
 *   const fastSquare = memoize(slowSquare);
 *   fastSquare(4); // 16, computed
 *   fastSquare(4); // 16, from cache
 */
function memoize(fn) {
  // const cache = new Map();
  // return function(...args) {
  //   const key = JSON.stringify(args);
  //   if (cache.has(key)) {
  //     return cache.get(key);
  //   }
  //   const result = fn.apply(this, args);
  //   cache.set(key, result);
  //   return result;
  // };
  throw new Error('Not implemented');
}

module.exports = { createCounter, once, memoize };
