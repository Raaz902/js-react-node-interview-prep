/**
 * 1. myNew(Constructor, ...args)
 *
 * Do what the `new` keyword does, without using `new`:
 *   a) create an empty object whose prototype is Constructor.prototype
 *   b) call Constructor with `this` = that object and the args
 *   c) if Constructor returned an object (or function), return that;
 *      otherwise return the object from step (a)
 *
 *   function Person(name) { this.name = name; }
 *   const p = myNew(Person, 'Sam');
 *   p.name;                // 'Sam'
 *   p instanceof Person;   // true
 */
function myNew(Constructor, ...args) {
  throw new Error('Not implemented');
}

/**
 * 2. myInstanceOf(value, Constructor)
 *
 * Do what `value instanceof Constructor` does, without using instanceof:
 * walk up value's prototype chain (Object.getPrototypeOf) and return true
 * if you meet Constructor.prototype. Return false at the end of the chain (null).
 * Primitives (numbers, strings, null, undefined...) always return false.
 *
 *   myInstanceOf([], Array);  // true
 *   myInstanceOf([], Object); // true
 *   myInstanceOf(5, Number);  // false
 */
function myInstanceOf(value, Constructor) {
  throw new Error('Not implemented');
}

/**
 * 3. myObjectCreate(proto)
 *
 * Do what Object.create(proto) does, without using Object.create:
 * return a new empty object whose prototype is `proto`.
 * `proto` may be an object or null. Anything else -> throw a TypeError.
 *
 *   const animal = { speak() { return 'sound'; } };
 *   const dog = myObjectCreate(animal);
 *   dog.speak(); // 'sound' (found on the prototype)
 */
function myObjectCreate(proto) {
  throw new Error('Not implemented');
}

module.exports = { myNew, myInstanceOf, myObjectCreate };
