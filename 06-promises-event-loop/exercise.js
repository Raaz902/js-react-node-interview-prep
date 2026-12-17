/**
 * Rebuild the Promise combinators, plus a few async helpers.
 * Don't use the built-in Promise.all / allSettled / race / any inside them.
 * You may use `new Promise(...)`, `.then`, `async/await`, and Promise.resolve.
 *
 * Tip: wrap each input with Promise.resolve(item) so plain values
 * (not promises) in the input also work.
 */

/**
 * 1. promiseAll(items)
 * Resolves with an array of results IN THE INPUT ORDER (not finish order).
 * Rejects as soon as any item rejects, with that error.
 * Empty input -> resolves with [].
 *
 *   await promiseAll([Promise.resolve(1), 2, sleep(10).then(() => 3)]); // [1, 2, 3]
 */
function promiseAll(items) {
  throw new Error('Not implemented');
}

/**
 * 2. promiseAllSettled(items)
 * Never rejects. Resolves with one object per item, in input order:
 *   { status: 'fulfilled', value }  or  { status: 'rejected', reason }
 */
function promiseAllSettled(items) {
  throw new Error('Not implemented');
}

/**
 * 3. promiseRace(items)
 * Settles the same way as whichever item settles FIRST (resolve or reject).
 */
function promiseRace(items) {
  throw new Error('Not implemented');
}

/**
 * 4. promiseAny(items)
 * Resolves with the first item that FULFILLS (rejections are skipped).
 * If ALL reject (or the input is empty), reject with
 *   new AggregateError(errorsInInputOrder, 'All promises were rejected')
 */
function promiseAny(items) {
  throw new Error('Not implemented');
}

/**
 * 5. sleep(ms)
 * Returns a promise that resolves after ms milliseconds.
 *   await sleep(100);
 */
function sleep(ms) {
  throw new Error('Not implemented');
}

/**
 * 6. retry(fn, retries)
 * fn returns a promise. Call it; if it rejects, try again,
 * up to `retries` extra times. Resolve with the first success.
 * If every attempt fails, reject with the LAST error.
 *
 *   retry(fetchData, 2); // up to 3 calls in total
 */
async function retry(fn, retries) {
  throw new Error('Not implemented');
}

/**
 * 7. runWithLimit(tasks, limit)
 * tasks is an array of functions; each returns a promise when called.
 * Run them with at most `limit` running at the same time.
 * Resolve with all results in the INPUT ORDER. Reject if any task rejects.
 *
 * Classic interview question: "fetch 100 URLs, but only 5 at a time".
 * Hint: start `limit` workers; each worker keeps taking the next task index
 * until there are none left.
 */
function runWithLimit(tasks, limit) {
  throw new Error('Not implemented');
}

module.exports = {
  promiseAll,
  promiseAllSettled,
  promiseRace,
  promiseAny,
  sleep,
  retry,
  runWithLimit,
};
