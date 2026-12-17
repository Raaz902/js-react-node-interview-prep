const test = require('node:test');
const assert = require('node:assert/strict');
const { createCounter, once, memoize } = require(process.env.SOLUTION ? './solution' : './exercise');

test('createCounter: increment / decrement / value / reset', () => {
  const c = createCounter(5);
  assert.equal(c.increment(), 6);
  assert.equal(c.increment(), 7);
  assert.equal(c.decrement(), 6);
  assert.equal(c.value(), 6);
  assert.equal(c.reset(), 5);
  assert.equal(c.value(), 5);
});

test('createCounter: defaults to 0', () => {
  assert.equal(createCounter().value(), 0);
});

test('createCounter: count is private', () => {
  const c = createCounter(1);
  const visible = Object.values(c).filter((v) => typeof v !== 'function');
  assert.deepEqual(visible, [], 'the returned object should only contain methods');
});

test('createCounter: counters are independent', () => {
  const a = createCounter();
  const b = createCounter();
  a.increment();
  a.increment();
  b.increment();
  assert.equal(a.value(), 2);
  assert.equal(b.value(), 1);
});

test('once: calls fn only one time and caches the result', () => {
  let calls = 0;
  const init = once((x) => {
    calls++;
    return x * 2;
  });
  assert.equal(init(5), 10);
  assert.equal(init(100), 10);
  assert.equal(calls, 1);
});

test('once: keeps `this`', () => {
  const obj = { n: 3, get: once(function () { return this.n; }) };
  assert.equal(obj.get(), 3);
});

test('memoize: same args come from the cache', () => {
  let calls = 0;
  const add = memoize((a, b) => {
    calls++;
    return a + b;
  });
  assert.equal(add(1, 2), 3);
  assert.equal(add(1, 2), 3);
  assert.equal(calls, 1);
  assert.equal(add(2, 3), 5);
  assert.equal(calls, 2);
});

test('memoize: caches falsy results too', () => {
  let calls = 0;
  const zero = memoize(() => {
    calls++;
    return 0;
  });
  zero();
  zero();
  assert.equal(calls, 1);
});
