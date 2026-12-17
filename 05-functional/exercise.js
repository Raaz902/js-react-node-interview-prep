/**
 * 1. curry(fn)
 *
 * Return a curried version of fn. Keep collecting arguments until you have
 * at least fn.length of them, then call fn with all of them.
 *
 *   const add3 = (a, b, c) => a + b + c;
 *   const curried = curry(add3);
 *   curried(1)(2)(3);  // 6
 *   curried(1, 2)(3);  // 6
 *   curried(1)(2, 3);  // 6
 *   curried(1, 2, 3);  // 6
 */
function curry(fn) {
  throw new Error('Not implemented');
}

/**
 * 2. compose(...fns)  and  3. pipe(...fns)
 *
 * Both combine functions into one. compose runs them RIGHT to LEFT,
 * pipe runs them LEFT to RIGHT. With no functions, return the input unchanged.
 *
 *   const inc = (x) => x + 1;
 *   const double = (x) => x * 2;
 *   compose(inc, double)(5); // inc(double(5)) = 11
 *   pipe(inc, double)(5);    // double(inc(5)) = 12
 *
 * Hint: reduce / reduceRight.
 */
function compose(...fns) {
  throw new Error('Not implemented');
}

function pipe(...fns) {
  throw new Error('Not implemented');
}

/**
 * 4. debounce(fn, wait)
 *
 * Return a function that delays calling fn until `wait` ms have passed
 * since the LAST call. Every new call restarts the timer.
 * fn gets the arguments (and `this`) of the last call.
 * Use case: search box that only fetches after the user stops typing.
 *
 * Also add a `cancel()` method on the returned function that clears
 * the pending call.
 *
 *   const save = debounce(() => console.log('saved'), 300);
 *   save(); save(); save(); // 'saved' printed once, 300ms after the last call
 */
function debounce(fn, wait) {
  throw new Error('Not implemented');
}

/**
 * 5. throttle(fn, wait)
 *
 * Return a function that calls fn AT MOST once every `wait` ms.
 * The first call runs immediately. Calls during the next `wait` ms are ignored.
 * After `wait` ms, the next call runs immediately again.
 * Use case: scroll / resize handlers.
 *
 *   const onScroll = throttle(() => console.log('scroll'), 100);
 */
function throttle(fn, wait) {
  throw new Error('Not implemented');
}

module.exports = { curry, compose, pipe, debounce, throttle };
