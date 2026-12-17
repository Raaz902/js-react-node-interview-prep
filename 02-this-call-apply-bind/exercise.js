/**
 * Write your own versions of call, apply and bind.
 * Don't use the built-in .call / .apply / .bind inside them.
 *
 * Hint for myCall: if you do `obj.fn()`, `this` inside fn is `obj`.
 * So temporarily put the function on thisArg, call it, then remove it.
 * Use a Symbol as the key so you don't overwrite a real property.
 */

/**
 * 1. fn.myCall(thisArg, ...args)
 *
 *   function greet(greeting) { return `${greeting}, ${this.name}`; }
 *   greet.myCall({ name: 'Ana' }, 'Hi'); // 'Hi, Ana'
 *
 * If thisArg is null/undefined, use globalThis.
 * If thisArg is a primitive (e.g. 5), wrap it with Object(thisArg).
 */
Function.prototype.myCall = function (thisArg, ...args) {
  throw new Error('Not implemented');
};

/**
 * 2. fn.myApply(thisArg, argsArray)
 *
 * Same as myCall, but the arguments come as an array (or nothing).
 *   greet.myApply({ name: 'Ana' }, ['Hello']); // 'Hello, Ana'
 */
Function.prototype.myApply = function (thisArg, argsArray) {
  throw new Error('Not implemented');
};

/**
 * 3. fn.myBind(thisArg, ...presetArgs)
 *
 * Return a NEW function that, when called, calls fn with `this` = thisArg
 * and the preset arguments followed by the new arguments (partial application).
 *
 *   const add = function (a, b, c) { return this.base + a + b + c; };
 *   const bound = add.myBind({ base: 10 }, 1);
 *   bound(2, 3); // 16
 *
 * Bonus (one test): if the bound function is called with `new`,
 * ignore thisArg and construct an instance of the original function.
 * Hint: `new.target` is defined inside a function called with `new`.
 */
Function.prototype.myBind = function (thisArg, ...presetArgs) {
  throw new Error('Not implemented');
};
