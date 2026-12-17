/**
 * Write polyfills for map, filter and reduce on Array.prototype.
 * Don't use the built-in map/filter/reduce/forEach inside them: use a for loop.
 * Inside these functions, `this` is the array.
 *
 * Details interviewers check:
 *  - the callback gets (element, index, array)
 *  - the optional second argument `thisArg` is used as `this` in the callback
 *  - holes in sparse arrays ([1, , 3]) are skipped: check `i in this`
 */

/**
 * 1. arr.myMap(callback, thisArg)
 *   [1, 2, 3].myMap((x) => x * 2); // [2, 4, 6]
 */
Array.prototype.myMap = function (callback, thisArg) {
  throw new Error('Not implemented');
};

/**
 * 2. arr.myFilter(callback, thisArg)
 *   [1, 2, 3, 4].myFilter((x) => x % 2 === 0); // [2, 4]
 */
Array.prototype.myFilter = function (callback, thisArg) {
  throw new Error('Not implemented');
};

/**
 * 3. arr.myReduce(callback, initialValue)
 *   [1, 2, 3].myReduce((acc, x) => acc + x, 0); // 6
 *   [1, 2, 3].myReduce((acc, x) => acc + x);    // 6 (starts from first element)
 *
 * callback gets (accumulator, element, index, array).
 * No initialValue: start with the first element and loop from index 1.
 * No initialValue AND empty array: throw a TypeError.
 * Careful: an initialValue of 0 or undefined still counts as given.
 * Use arguments.length to tell "not passed" from "passed undefined".
 */
Array.prototype.myReduce = function (callback, initialValue) {
  throw new Error('Not implemented');
};

/**
 * 4. flatten(arr, depth = Infinity)
 *
 * Do what arr.flat(depth) does, without using .flat():
 *   flatten([1, [2, [3, [4]]]]);    // [1, 2, 3, 4]
 *   flatten([1, [2, [3, [4]]]], 1); // [1, 2, [3, [4]]]
 *
 * Try it recursively first. Then, for extra practice, iteratively with a stack.
 */
function flatten(arr, depth = Infinity) {
  throw new Error('Not implemented');
}

module.exports = { flatten };
