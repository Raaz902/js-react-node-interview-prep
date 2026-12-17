function isObjectLike(v) {
  return v !== null && (typeof v === 'object' || typeof v === 'function');
}

function myNew(Constructor, ...args) {
  const obj = Object.create(Constructor.prototype);
  const result = Constructor.apply(obj, args);
  return isObjectLike(result) ? result : obj;
}

function myInstanceOf(value, Constructor) {
  if (!isObjectLike(value)) return false;
  let proto = Object.getPrototypeOf(value);
  while (proto !== null) {
    if (proto === Constructor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}

function myObjectCreate(proto) {
  if (proto !== null && !isObjectLike(proto)) {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  function F() {}
  F.prototype = proto;
  const obj = new F();
  // `new F()` with F.prototype = null would link to Object.prototype instead
  if (proto === null) Object.setPrototypeOf(obj, null);
  return obj;
}

module.exports = { myNew, myInstanceOf, myObjectCreate };
