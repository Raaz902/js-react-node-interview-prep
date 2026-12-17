/**
 * 1. deepClone(value)
 *
 * Return a deep copy: changing the copy must never change the original.
 * Don't use structuredClone or JSON.parse(JSON.stringify(...)).
 *
 * Handle, in this order of difficulty:
 *   a) primitives (return as-is), plain objects, arrays
 *   b) Date (new Date with the same time), Map, Set
 *   c) circular references: obj.self = obj must not loop forever.
 *      Hint: a WeakMap from original -> copy, checked before cloning.
 *
 * Functions can be returned as-is (they're not copied).
 */
function deepClone(value) {
  throw new Error('Not implemented');
}

/**
 * 2. deepEqual(a, b)
 *
 * true if a and b have the same structure and values.
 *   deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 2 }] }); // true
 *   deepEqual([1, 2], { 0: 1, 1: 2 });                      // false (array vs object)
 *   deepEqual(NaN, NaN);                                    // true
 *
 * Only plain objects, arrays and primitives need to be supported.
 * Same keys with the same values, in any order. Hint: Object.is for primitives.
 */
function deepEqual(a, b) {
  throw new Error('Not implemented');
}

/**
 * 3. get(obj, path, defaultValue)
 *
 * Like lodash's _.get. Read a nested value by a path string or array.
 * Return defaultValue if any step along the path is missing (null/undefined).
 *
 *   const data = { user: { posts: [{ title: 'Hi' }] } };
 *   get(data, 'user.posts[0].title');       // 'Hi'
 *   get(data, ['user', 'posts', 0, 'title']); // 'Hi'
 *   get(data, 'user.address.city', 'N/A');  // 'N/A'
 *
 * Hint: turn 'a[0].b' into ['a', '0', 'b'] with replace + split.
 */
function get(obj, path, defaultValue) {
  throw new Error('Not implemented');
}

module.exports = { deepClone, deepEqual, get };
