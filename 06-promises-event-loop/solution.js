function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const list = [...items];
    const results = new Array(list.length);
    let remaining = list.length;
    if (remaining === 0) return resolve(results);

    list.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value; // store by index to keep input order
        if (--remaining === 0) resolve(results);
      }, reject); // first rejection wins; later calls to reject are ignored
    });
  });
}

function promiseAllSettled(items) {
  return promiseAll(
    [...items].map((item) =>
      Promise.resolve(item).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason }),
      ),
    ),
  );
}

function promiseRace(items) {
  return new Promise((resolve, reject) => {
    for (const item of items) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

function promiseAny(items) {
  return new Promise((resolve, reject) => {
    const list = [...items];
    const errors = new Array(list.length);
    let remaining = list.length;
    if (remaining === 0) {
      return reject(new AggregateError([], 'All promises were rejected'));
    }
    list.forEach((item, i) => {
      Promise.resolve(item).then(resolve, (err) => {
        errors[i] = err;
        if (--remaining === 0) {
          reject(new AggregateError(errors, 'All promises were rejected'));
        }
      });
    });
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retry(fn, retries) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(); // `return await` so the catch below sees rejections
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const i = next++; // safe: JS is single-threaded, no await between read and write
      results[i] = await tasks[i]();
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

module.exports = {
  promiseAll,
  promiseAllSettled,
  promiseRace,
  promiseAny,
  sleep,
  retry,
  runWithLimit,
};
