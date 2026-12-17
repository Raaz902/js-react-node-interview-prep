Array.prototype.myMap = function (callback, thisArg) {
  const result = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) result[i] = callback.call(thisArg, this[i], i, this);
  }
  return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

Array.prototype.myReduce = function (callback, initialValue) {
  let i = 0;
  let acc;
  if (arguments.length >= 2) {
    acc = initialValue;
  } else {
    // skip leading holes to find the first real element
    while (i < this.length && !(i in this)) i++;
    if (i >= this.length) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    acc = this[i++];
  }
  for (; i < this.length; i++) {
    if (i in this) acc = callback(acc, this[i], i, this);
  }
  return acc;
};

// Recursive
function flatten(arr, depth = Infinity) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

// Iterative alternative (full depth only), using a stack:
// function flattenIterative(arr) {
//   const stack = [...arr];
//   const result = [];
//   while (stack.length) {
//     const item = stack.pop();
//     if (Array.isArray(item)) stack.push(...item);
//     else result.push(item);
//   }
//   return result.reverse();
// }

module.exports = { flatten };
