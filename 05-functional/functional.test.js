const test = require('node:test');
const assert = require('node:assert/strict');
const { curry, compose, pipe, debounce, throttle } = require(process.env.SOLUTION ? './solution' : './exercise');

test('curry: all call shapes', () => {
  const add3 = (a, b, c) => a + b + c;
  const c = curry(add3);
  assert.equal(c(1)(2)(3), 6);
  assert.equal(c(1, 2)(3), 6);
  assert.equal(c(1)(2, 3), 6);
  assert.equal(c(1, 2, 3), 6);
});

test('curry: partial results are reusable', () => {
  const c = curry((a, b) => a * b);
  const double = c(2);
  assert.equal(double(5), 10);
  assert.equal(double(7), 14);
});

const inc = (x) => x + 1;
const double = (x) => x * 2;

test('compose: right to left', () => {
  assert.equal(compose(inc, double)(5), 11);
  assert.equal(compose(double, inc)(5), 12);
});

test('pipe: left to right', () => {
  assert.equal(pipe(inc, double)(5), 12);
  assert.equal(pipe(double, inc)(5), 11);
});

test('compose / pipe: no functions returns the input', () => {
  assert.equal(compose()(7), 7);
  assert.equal(pipe()(7), 7);
});

// Fake timers: t.mock.timers lets the test move time forward with tick(ms).
function useFakeTimers(t) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  return t.mock.timers;
}

test('debounce: calls once after calls stop, with the last args', (t) => {
  const clock = useFakeTimers(t);
  const calls = [];
  const fn = debounce((x) => calls.push(x), 100);

  fn('a');
  clock.tick(50);
  fn('b');
  clock.tick(50);
  fn('c');
  clock.tick(99);
  assert.deepEqual(calls, [], 'should not have run yet');

  clock.tick(1);
  assert.deepEqual(calls, ['c']);
});

test('debounce: keeps this', (t) => {
  const clock = useFakeTimers(t);
  let seen;
  const obj = { name: 'obj', run: debounce(function () { seen = this.name; }, 10) };
  obj.run();
  clock.tick(10);
  assert.equal(seen, 'obj');
});

test('debounce: cancel stops the pending call', (t) => {
  const clock = useFakeTimers(t);
  let calls = 0;
  const fn = debounce(() => calls++, 100);
  fn();
  assert.equal(typeof fn.cancel, 'function', 'add a cancel() method');
  fn.cancel();
  clock.tick(200);
  assert.equal(calls, 0);
});

test('throttle: runs first call now, ignores calls inside the window', (t) => {
  const clock = useFakeTimers(t);
  const calls = [];
  const fn = throttle((x) => calls.push(x), 100);

  fn(1);
  assert.deepEqual(calls, [1], 'first call should run immediately');
  fn(2);
  clock.tick(50);
  fn(3);
  assert.deepEqual(calls, [1]);

  clock.tick(50);
  fn(4);
  assert.deepEqual(calls, [1, 4]);
});

test('throttle: keeps this and args', (t) => {
  useFakeTimers(t);
  let seen;
  const obj = { n: 2, run: throttle(function (m) { seen = this.n * m; }, 10) };
  obj.run(5);
  assert.equal(seen, 10);
});
