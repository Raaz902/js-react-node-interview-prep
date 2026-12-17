function sum(...args) {
  const total = args.reduce((a, b) => a + b, 0);
  // closure remembers `total`; no args → done
  return (...more) => (more.length === 0 ? total : sum(total, ...more));
}

function chunk(arr, size) {
  if (size < 1) return [];
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function groupBy(arr, keyOrFn) {
  const getKey = typeof keyOrFn === 'function' ? keyOrFn : (item) => item[keyOrFn];
  return arr.reduce((groups, item) => {
    const key = getKey(item);
    (groups[key] ||= []).push(item);
    return groups;
  }, {});
}

function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timeout')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

class MyPromise {
  #state = 'pending';
  #value;
  #handlers = [];

  constructor(executor) {
    let locked = false; // only the first resolve/reject counts

    const resolve = (value) => {
      if (locked) return;
      locked = true;
      this.#adopt(value);
    };
    const reject = (error) => {
      if (locked) return;
      locked = true;
      this.#settle('rejected', error);
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  // If value is a promise/thenable, wait for it; otherwise fulfil with it.
  #adopt(value) {
    if (value !== null && (typeof value === 'object' || typeof value === 'function')) {
      let then;
      try {
        then = value.then;
      } catch (err) {
        return this.#settle('rejected', err);
      }
      if (typeof then === 'function') {
        let called = false;
        try {
          then.call(
            value,
            (v) => { if (!called) { called = true; this.#adopt(v); } },
            (e) => { if (!called) { called = true; this.#settle('rejected', e); } },
          );
        } catch (err) {
          if (!called) this.#settle('rejected', err);
        }
        return;
      }
    }
    this.#settle('fulfilled', value);
  }

  #settle(state, value) {
    if (this.#state !== 'pending') return;
    this.#state = state;
    this.#value = value;
    this.#handlers.forEach((h) => queueMicrotask(h));
    this.#handlers = [];
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const handle = () => {
        const fulfilled = this.#state === 'fulfilled';
        const callback = fulfilled ? onFulfilled : onRejected;
        if (typeof callback !== 'function') {
          // pass through
          return fulfilled ? resolve(this.#value) : reject(this.#value);
        }
        try {
          resolve(callback(this.#value));
        } catch (err) {
          reject(err);
        }
      };

      if (this.#state === 'pending') this.#handlers.push(handle);
      else queueMicrotask(handle);
    });
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }

  static resolve(value) {
    return value instanceof MyPromise ? value : new MyPromise((res) => res(value));
  }

  static reject(error) {
    return new MyPromise((_, rej) => rej(error));
  }
}

module.exports = { sum, chunk, groupBy, promisify, withTimeout, MyPromise };
