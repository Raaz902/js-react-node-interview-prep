const test = require('node:test');
const assert = require('node:assert/strict');
const { deepClone, deepEqual, get } = require(process.env.SOLUTION ? './solution' : './exercise');

test('deepClone: primitives come back unchanged', () => {
  assert.equal(deepClone(5), 5);
  assert.equal(deepClone('s'), 's');
  assert.equal(deepClone(null), null);
  assert.equal(deepClone(undefined), undefined);
});

test('deepClone: nested objects and arrays are independent', () => {
  const original = { a: 1, nested: { list: [1, { deep: true }] } };
  const copy = deepClone(original);
  assert.deepEqual(copy, original);
  assert.notEqual(copy.nested, original.nested);
  assert.notEqual(copy.nested.list, original.nested.list);

  copy.nested.list[1].deep = false;
  copy.nested.list.push(99);
  assert.equal(original.nested.list[1].deep, true);
  assert.equal(original.nested.list.length, 2);
});

test('deepClone: arrays stay arrays', () => {
  assert.ok(Array.isArray(deepClone([1, [2]])));
  assert.ok(Array.isArray(deepClone({ x: [1] }).x));
});

test('deepClone: Date', () => {
  const d = new Date('2024-01-01');
  const copy = deepClone({ d }).d;
  assert.ok(copy instanceof Date);
  assert.equal(copy.getTime(), d.getTime());
  assert.notEqual(copy, d);
});

test('deepClone: Map and Set', () => {
  const inner = { n: 1 };
  const original = { m: new Map([['k', inner]]), s: new Set([inner]) };
  const copy = deepClone(original);
  assert.ok(copy.m instanceof Map);
  assert.ok(copy.s instanceof Set);
  assert.deepEqual(copy.m.get('k'), { n: 1 });
  assert.notEqual(copy.m.get('k'), inner);
  assert.notEqual([...copy.s][0], inner);
});

test('deepClone: circular references', () => {
  const obj = { name: 'loop' };
  obj.self = obj;
  const copy = deepClone(obj);
  assert.equal(copy.name, 'loop');
  assert.equal(copy.self, copy);
  assert.notEqual(copy, obj);
});

test('deepEqual: equal structures', () => {
  assert.equal(deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 2 }] }), true);
  assert.equal(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }), true);
  assert.equal(deepEqual([], []), true);
  assert.equal(deepEqual(NaN, NaN), true);
  assert.equal(deepEqual('a', 'a'), true);
});

test('deepEqual: different structures', () => {
  assert.equal(deepEqual({ a: 1 }, { a: 2 }), false);
  assert.equal(deepEqual({ a: 1 }, { a: 1, b: 2 }), false);
  assert.equal(deepEqual({ a: undefined }, { b: undefined }), false);
  assert.equal(deepEqual([1, 2], { 0: 1, 1: 2 }), false);
  assert.equal(deepEqual([1, [2]], [1, [3]]), false);
  assert.equal(deepEqual(null, {}), false);
  assert.equal(deepEqual(1, '1'), false);
});

const data = { user: { name: 'Ana', posts: [{ title: 'Hi' }], active: false, score: 0 } };

test('get: dot and bracket paths', () => {
  assert.equal(get(data, 'user.name'), 'Ana');
  assert.equal(get(data, 'user.posts[0].title'), 'Hi');
});

test('get: array paths', () => {
  assert.equal(get(data, ['user', 'posts', 0, 'title']), 'Hi');
});

test('get: missing paths return the default', () => {
  assert.equal(get(data, 'user.address.city', 'N/A'), 'N/A');
  assert.equal(get(data, 'user.posts[5].title', 'none'), 'none');
  assert.equal(get(data, 'nope'), undefined);
});

test('get: falsy values are not replaced by the default', () => {
  assert.equal(get(data, 'user.active', true), false);
  assert.equal(get(data, 'user.score', 10), 0);
});
