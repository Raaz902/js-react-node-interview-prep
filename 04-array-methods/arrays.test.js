const test = require('node:test');
const assert = require('node:assert/strict');
const { flatten } = require(process.env.SOLUTION ? './solution' : './exercise');

test('myMap: basic', () => {
  assert.deepEqual([1, 2, 3].myMap((x) => x * 2), [2, 4, 6]);
});

test('myMap: passes element, index, array', () => {
  const arr = ['a', 'b'];
  const seen = arr.myMap((el, i, a) => [el, i, a === arr]);
  assert.deepEqual(seen, [['a', 0, true], ['b', 1, true]]);
});

test('myMap: uses thisArg', () => {
  const ctx = { factor: 10 };
  assert.deepEqual([1, 2].myMap(function (x) { return x * this.factor; }, ctx), [10, 20]);
});

test('myMap: does not change the original', () => {
  const arr = [1, 2];
  arr.myMap((x) => x + 1);
  assert.deepEqual(arr, [1, 2]);
});

test('myMap: skips holes', () => {
  let calls = 0;
  const out = [1, , 3].myMap((x) => { calls++; return x; }); // eslint-disable-line no-sparse-arrays
  assert.equal(calls, 2);
  assert.equal(out.length, 3);
  assert.equal(1 in out, false);
});

test('myFilter: basic', () => {
  assert.deepEqual([1, 2, 3, 4].myFilter((x) => x % 2 === 0), [2, 4]);
});

test('myFilter: passes index and thisArg', () => {
  const ctx = { min: 2 };
  const out = [5, 1, 7].myFilter(function (x, i) { return i >= this.min - 1; }, ctx);
  assert.deepEqual(out, [1, 7]);
});

test('myReduce: with initial value', () => {
  assert.equal([1, 2, 3].myReduce((acc, x) => acc + x, 0), 6);
  assert.deepEqual(['a', 'b'].myReduce((acc, x, i) => ({ ...acc, [x]: i }), {}), { a: 0, b: 1 });
});

test('myReduce: without initial value', () => {
  assert.equal([1, 2, 3].myReduce((acc, x) => acc + x), 6);
  assert.equal([7].myReduce((acc, x) => acc + x), 7);
});

test('myReduce: initial value of undefined still counts', () => {
  const out = [1, 2].myReduce((acc, x) => `${acc},${x}`, undefined);
  assert.equal(out, 'undefined,1,2');
});

test('myReduce: empty array, no initial value throws TypeError', () => {
  assert.throws(() => [].myReduce((a, b) => a + b), TypeError);
});

test('myReduce: empty array with initial value returns it', () => {
  assert.equal([].myReduce((a, b) => a + b, 42), 42);
});

test('flatten: full depth by default', () => {
  assert.deepEqual(flatten([1, [2, [3, [4]]], 5]), [1, 2, 3, 4, 5]);
});

test('flatten: respects depth', () => {
  assert.deepEqual(flatten([1, [2, [3, [4]]]], 1), [1, 2, [3, [4]]]);
  assert.deepEqual(flatten([1, [2, [3, [4]]]], 2), [1, 2, 3, [4]]);
  assert.deepEqual(flatten([1, [2]], 0), [1, [2]]);
});

test('flatten: does not change the original', () => {
  const arr = [1, [2, [3]]];
  flatten(arr);
  assert.deepEqual(arr, [1, [2, [3]]]);
});
