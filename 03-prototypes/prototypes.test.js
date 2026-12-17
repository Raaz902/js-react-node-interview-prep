const test = require('node:test');
const assert = require('node:assert/strict');
const { myNew, myInstanceOf, myObjectCreate } = require(process.env.SOLUTION ? './solution' : './exercise');

function Person(name) { this.name = name; }
Person.prototype.hi = function () { return `hi ${this.name}`; };

test('myNew: sets properties and links the prototype', () => {
  const p = myNew(Person, 'Sam');
  assert.equal(p.name, 'Sam');
  assert.equal(p.hi(), 'hi Sam');
  assert.equal(Object.getPrototypeOf(p), Person.prototype);
});

test('myNew: returned object from constructor wins', () => {
  function Weird() { this.a = 1; return { b: 2 }; }
  assert.deepEqual(myNew(Weird), { b: 2 });
});

test('myNew: returned primitive from constructor is ignored', () => {
  function Prim() { this.a = 1; return 42; }
  const obj = myNew(Prim);
  assert.equal(obj.a, 1);
});

test('myInstanceOf: matches instanceof', () => {
  class Animal {}
  class Dog extends Animal {}
  const d = new Dog();
  assert.equal(myInstanceOf(d, Dog), true);
  assert.equal(myInstanceOf(d, Animal), true);
  assert.equal(myInstanceOf(d, Object), true);
  assert.equal(myInstanceOf(d, Array), false);
  assert.equal(myInstanceOf([], Array), true);
  assert.equal(myInstanceOf(() => {}, Function), true);
});

test('myInstanceOf: primitives and null are false', () => {
  assert.equal(myInstanceOf(5, Number), false);
  assert.equal(myInstanceOf('s', String), false);
  assert.equal(myInstanceOf(null, Object), false);
  assert.equal(myInstanceOf(undefined, Object), false);
});

test('myInstanceOf: object with null prototype', () => {
  assert.equal(myInstanceOf(Object.create(null), Object), false);
});

test('myObjectCreate: links the prototype', () => {
  const animal = { speak() { return 'sound'; } };
  const dog = myObjectCreate(animal);
  assert.equal(dog.speak(), 'sound');
  assert.equal(Object.getPrototypeOf(dog), animal);
  assert.deepEqual(Object.keys(dog), []);
});

test('myObjectCreate: null prototype', () => {
  const bare = myObjectCreate(null);
  assert.equal(Object.getPrototypeOf(bare), null);
});

test('myObjectCreate: rejects non-objects', () => {
  assert.throws(() => myObjectCreate(5), TypeError);
  assert.throws(() => myObjectCreate(undefined), TypeError);
});
