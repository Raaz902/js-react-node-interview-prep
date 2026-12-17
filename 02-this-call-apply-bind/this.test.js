const test = require('node:test');
const assert = require('node:assert/strict');
require(process.env.SOLUTION ? './solution' : './exercise');

function greet(greeting, punct = '') {
  return `${greeting}, ${this.name}${punct}`;
}

test('myCall: sets this and passes args', () => {
  assert.equal(greet.myCall({ name: 'Ana' }, 'Hi', '!'), 'Hi, Ana!');
});

test('myCall: does not leave extra properties on thisArg', () => {
  const obj = { name: 'Ana' };
  greet.myCall(obj, 'Hi');
  assert.deepEqual(Reflect.ownKeys(obj), ['name']);
});

test('myCall: null thisArg uses globalThis', () => {
  function getThis() { return this; }
  assert.equal(getThis.myCall(null), globalThis);
});

test('myCall: primitive thisArg is boxed', () => {
  function getThis() { return this; }
  const result = getThis.myCall(5);
  assert.equal(typeof result, 'object');
  assert.equal(result.valueOf(), 5);
});

test('myApply: takes an array of args', () => {
  assert.equal(greet.myApply({ name: 'Bo' }, ['Hello', '?']), 'Hello, Bo?');
});

test('myApply: works without an args array', () => {
  function getName() { return this.name; }
  assert.equal(getName.myApply({ name: 'Cy' }), 'Cy');
});

test('myBind: returns a function with fixed this', () => {
  const bound = greet.myBind({ name: 'Di' });
  assert.equal(typeof bound, 'function');
  assert.equal(bound('Hey'), 'Hey, Di');
});

test('myBind: partial application', () => {
  const add = function (a, b, c) { return this.base + a + b + c; };
  const bound = add.myBind({ base: 10 }, 1);
  assert.equal(bound(2, 3), 16);
});

test('myBind: this cannot be changed later', () => {
  function getName() { return this.name; }
  const bound = getName.myBind({ name: 'first' });
  const obj = { name: 'second', bound };
  assert.equal(obj.bound(), 'first');
});

test('myBind (bonus): works with new', () => {
  function Point(x, y) { this.x = x; this.y = y; }
  const BoundPoint = Point.myBind({ ignored: true }, 1);
  const p = new BoundPoint(2);
  assert.equal(p.x, 1);
  assert.equal(p.y, 2);
  assert.ok(p instanceof Point);
});
