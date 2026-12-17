Function.prototype.myCall = function (thisArg, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function');
  }
  const context = thisArg == null ? globalThis : Object(thisArg);
  const key = Symbol('fn'); // unique key, can't clash with existing props
  context[key] = this; // `this` here is the function being called
  try {
    return context[key](...args); // called as a method -> `this` = context
  } finally {
    delete context[key];
  }
};

Function.prototype.myApply = function (thisArg, argsArray) {
  return this.myCall(thisArg, ...(argsArray ?? []));
};

Function.prototype.myBind = function (thisArg, ...presetArgs) {
  const fn = this;
  function bound(...args) {
    if (new.target) {
      // Called with `new`: `new` wins over bind, so thisArg is ignored
      return new fn(...presetArgs, ...args);
    }
    return fn.myApply(thisArg, [...presetArgs, ...args]);
  }
  if (fn.prototype) bound.prototype = Object.create(fn.prototype);
  return bound;
};
