const test = require('node:test');
const assert = require('node:assert/strict');
const { sum, chunk, groupBy, promisify, withTimeout, MyPromise } = require(
  process.env.SOLUTION ? './solution' : './exercise',
);

const later = (value, ms) => new Promise((res) => setTimeout(() => res(value), ms));

test('sum: infinite currying', () => {
  assert.equal(sum(1)(2)(3)(), 6);
  assert.equal(sum(5)(), 5);
  assert.equal(sum(1, 2)(3, 4)(), 10);
  assert.equal(sum()(), 0);
});

test('sum: partial results are independent', () => {
  const base = sum(10);
  assert.equal(base(1)(), 11);
  assert.equal(base(2)(), 12);
});

test('chunk', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]);
  assert.deepEqual(chunk([], 3), []);
  assert.deepEqual(chunk([1, 2], 0), []);
});

test('groupBy: with a function', () => {
  assert.deepEqual(groupBy([6.1, 4.2, 6.3], Math.floor), { 4: [4.2], 6: [6.1, 6.3] });
});

test('groupBy: with a property name', () => {
  const a = { n: 'a', city: 'Pune' };
  const b = { n: 'b', city: 'Goa' };
  const c = { n: 'c', city: 'Pune' };
  assert.deepEqual(groupBy([a, b, c], 'city'), { Pune: [a, c], Goa: [b] });
});

test('promisify: resolves with the result', async () => {
  const add = (a, b, cb) => setTimeout(() => cb(null, a + b), 5);
  assert.equal(await promisify(add)(2, 3), 5);
});

test('promisify: rejects with the error', async () => {
  const fail = (cb) => setTimeout(() => cb(new Error('nope')), 5);
  await assert.rejects(promisify(fail)(), { message: 'nope' });
});

test('promisify: keeps this', async () => {
  const obj = {
    factor: 3,
    times(n, cb) { cb(null, n * this.factor); },
  };
  obj.timesAsync = promisify(obj.times);
  assert.equal(await obj.timesAsync(4), 12);
});

test('withTimeout: fast promise wins', async () => {
  assert.equal(await withTimeout(later('ok', 5), 100), 'ok');
});

test('withTimeout: slow promise times out', async () => {
  await assert.rejects(withTimeout(later('slow', 100), 10), { message: 'Timeout' });
});

test('withTimeout: passes through rejections', async () => {
  await assert.rejects(withTimeout(Promise.reject(new Error('bad')), 100), { message: 'bad' });
});

test('MyPromise: executor runs now, then-callbacks run later', async () => {
  const log = [];
  const p = new MyPromise((resolve) => {
    log.push('executor');
    resolve(1);
  });
  p.then(() => log.push('then'));
  log.push('sync after');
  await later(null, 0);
  assert.deepEqual(log, ['executor', 'sync after', 'then']);
});

test('MyPromise: async resolve + chaining values', async () => {
  const result = await new Promise((done) => {
    new MyPromise((resolve) => setTimeout(() => resolve(2), 5))
      .then((x) => x * 10)
      .then((x) => x + 1)
      .then(done);
  });
  assert.equal(result, 21);
});

test('MyPromise: returning a promise from then waits for it', async () => {
  const result = await new Promise((done) => {
    MyPromise.resolve(1)
      .then((x) => new MyPromise((res) => setTimeout(() => res(x + 1), 5)))
      .then(done);
  });
  assert.equal(result, 2);
});

test('MyPromise: reject goes to catch, catch value continues the chain', async () => {
  const result = await new Promise((done) => {
    new MyPromise((_, reject) => reject(new Error('fail')))
      .then(() => 'skipped')
      .catch((err) => `recovered from ${err.message}`)
      .then(done);
  });
  assert.equal(result, 'recovered from fail');
});

test('MyPromise: throwing inside then rejects the next promise', async () => {
  const msg = await new Promise((done) => {
    MyPromise.resolve(1)
      .then(() => { throw new Error('thrown'); })
      .catch((e) => done(e.message));
  });
  assert.equal(msg, 'thrown');
});

test('MyPromise: executor that throws rejects', async () => {
  const msg = await new Promise((done) => {
    new MyPromise(() => { throw new Error('in executor'); }).catch((e) => done(e.message));
  });
  assert.equal(msg, 'in executor');
});

test('MyPromise: only the first resolve/reject counts', async () => {
  const seen = [];
  const p = new MyPromise((resolve, reject) => {
    resolve('first');
    resolve('second');
    reject(new Error('third'));
  });
  p.then((v) => seen.push(v), () => seen.push('rejected'));
  await later(null, 5);
  assert.deepEqual(seen, ['first']);
});

test('MyPromise: missing handlers pass values through', async () => {
  const value = await new Promise((done) => {
    MyPromise.resolve('kept').then().then(undefined, () => 'nope').then(done);
  });
  assert.equal(value, 'kept');
});

test('MyPromise: works with await (it is a thenable)', async () => {
  assert.equal(await new MyPromise((res) => setTimeout(() => res('awaited'), 5)), 'awaited');
  await assert.rejects(async () => { await MyPromise.reject(new Error('x')); }, { message: 'x' });
});
