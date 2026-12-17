/**
 * Popular "write this function" interview questions.
 * Each one combines ideas from earlier topics (closures, this, promises...).
 */

/**
 * 1. sum: infinite currying
 *
 * Keep adding until called with NO arguments, then return the total.
 *   sum(1)(2)(3)();    // 6
 *   sum(1, 2)(3, 4)(); // 10 (several args per call are fine too)
 *   sum(5)();          // 5
 *   sum()();           // 0
 */
function sum(...args) {
  throw new Error('Not implemented');
}

/**
 * 2. chunk(arr, size)
 *
 * Split an array into groups of `size`. The last group may be smaller.
 *   chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 *   chunk([1, 2], 5);          // [[1, 2]]
 *   chunk([1, 2], 0);          // []   (size < 1 → empty)
 */
function chunk(arr, size) {
  throw new Error('Not implemented');
}

/**
 * 3. groupBy(arr, keyOrFn)
 *
 * Group items into an object. keyOrFn is a property name OR a function.
 *   groupBy([6.1, 4.2, 6.3], Math.floor);
 *     // { 4: [4.2], 6: [6.1, 6.3] }
 *   groupBy([{ n: 'a', city: 'Pune' }, { n: 'b', city: 'Goa' }], 'city');
 *     // { Pune: [{...}], Goa: [{...}] }
 */
function groupBy(arr, keyOrFn) {
  throw new Error('Not implemented');
}

/**
 * 4. promisify(fn)
 *
 * fn uses a Node-style error-first callback as its LAST argument:
 *   fn(arg1, arg2, (err, result) => { ... })
 * Return a version that returns a Promise instead.
 * Keep `this` (so it works for methods too).
 *
 *   const readFileAsync = promisify(fs.readFile);
 *   const text = await readFileAsync('a.txt', 'utf8');
 */
function promisify(fn) {
  throw new Error('Not implemented');
}

/**
 * 5. withTimeout(promise, ms)
 *
 * Return a promise that settles like `promise`, unless `ms` passes first:
 * then reject with new Error('Timeout').
 * Bonus: clear the timer when the original promise settles first.
 *
 *   await withTimeout(fetch(url), 5000);
 */
function withTimeout(promise, ms) {
  throw new Error('Not implemented');
}

/**
 * 6. MyPromise: write your own Promise (a senior-level favourite)
 *
 * Must support:
 *   new MyPromise((resolve, reject) => { ... })  executor runs immediately;
 *                                                if it throws → rejected
 *   .then(onFulfilled, onRejected)  returns a NEW MyPromise (chaining)
 *       - callbacks run ASYNC (use queueMicrotask), even if already settled
 *       - the return value of a callback resolves the next promise
 *       - if a callback returns a promise/thenable, the next one waits for it
 *       - if a callback throws, the next promise rejects
 *       - a missing callback passes the value / error through
 *   .catch(onRejected)              same as .then(undefined, onRejected)
 *   MyPromise.resolve(value) / MyPromise.reject(error)
 *   Only the FIRST resolve/reject counts.
 *
 * Hint: store state ('pending' | 'fulfilled' | 'rejected'), the value,
 * and a list of handlers to run when it settles.
 */
class MyPromise {
  constructor(executor) {
    throw new Error('Not implemented');
  }

  then(onFulfilled, onRejected) {
    throw new Error('Not implemented');
  }

  catch(onRejected) {
    throw new Error('Not implemented');
  }

  static resolve(value) {
    throw new Error('Not implemented');
  }

  static reject(error) {
    throw new Error('Not implemented');
  }
}

module.exports = { sum, chunk, groupBy, promisify, withTimeout, MyPromise };
