const test = require('node:test');
const assert = require('node:assert/strict');
const {
  promiseAll,
  promiseAllSettled,
  promiseRace,
  promiseAny,
  sleep,
  retry,
  runWithLimit,
} = require(process.env.SOLUTION ? './solution' : './exercise');

// Helpers that don't depend on your sleep()
const later = (value, ms) => new Promise((res) => setTimeout(() => res(value), ms));
const fail = (msg, ms) => new Promise((_, rej) => setTimeout(() => rej(new Error(msg)), ms));

test('promiseAll: keeps input order, accepts plain values', async () => {
  const result = await promiseAll([later('slow', 30), 'plain', later('fast', 5)]);
  assert.deepEqual(result, ['slow', 'plain', 'fast']);
});

test('promiseAll: empty input', async () => {
  assert.deepEqual(await promiseAll([]), []);
});

test('promiseAll: rejects with the first error', async () => {
  await assert.rejects(promiseAll([later(1, 30), fail('boom', 5), fail('late', 20)]), { message: 'boom' });
});

test('promiseAllSettled: reports every outcome in order', async () => {
  const err = new Error('nope');
  const result = await promiseAllSettled([later(1, 10), Promise.reject(err), 3]);
  assert.deepEqual(result, [
    { status: 'fulfilled', value: 1 },
    { status: 'rejected', reason: err },
    { status: 'fulfilled', value: 3 },
  ]);
});

test('promiseRace: first to settle wins (resolve)', async () => {
  assert.equal(await promiseRace([later('slow', 30), later('fast', 5)]), 'fast');
});

test('promiseRace: first to settle wins (reject)', async () => {
  await assert.rejects(promiseRace([later('slow', 30), fail('quick fail', 5)]), { message: 'quick fail' });
});

test('promiseAny: first fulfilled wins, rejections skipped', async () => {
  assert.equal(await promiseAny([fail('a', 5), later('ok', 20), fail('b', 1)]), 'ok');
});

test('promiseAny: all rejected -> AggregateError', async () => {
  await assert.rejects(promiseAny([fail('a', 10), fail('b', 5)]), (err) => {
    assert.ok(err instanceof AggregateError);
    assert.deepEqual(err.errors.map((e) => e.message), ['a', 'b']);
    return true;
  });
});

test('promiseAny: empty input -> AggregateError', async () => {
  await assert.rejects(promiseAny([]), AggregateError);
});

test('sleep: waits roughly ms', async () => {
  const start = Date.now();
  const value = await sleep(30);
  assert.equal(value, undefined);
  assert.ok(Date.now() - start >= 25, 'resolved too early');
});

test('retry: succeeds after failures', async () => {
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error(`fail ${calls}`);
    return 'done';
  };
  assert.equal(await retry(flaky, 5), 'done');
  assert.equal(calls, 3);
});

test('retry: gives up and throws the last error', async () => {
  let calls = 0;
  const broken = async () => {
    calls++;
    throw new Error(`fail ${calls}`);
  };
  await assert.rejects(retry(broken, 2), { message: 'fail 3' });
  assert.equal(calls, 3);
});

test('runWithLimit: never more than limit at once, results in order', async () => {
  let running = 0;
  let maxRunning = 0;
  const delays = [30, 10, 20, 5, 15, 25];
  const tasks = delays.map((ms, i) => async () => {
    running++;
    maxRunning = Math.max(maxRunning, running);
    await later(null, ms);
    running--;
    return i;
  });

  const result = await runWithLimit(tasks, 2);
  assert.deepEqual(result, [0, 1, 2, 3, 4, 5]);
  assert.equal(maxRunning, 2);
});

test('runWithLimit: tasks are not started all at once', async () => {
  let started = 0;
  const tasks = Array.from({ length: 5 }, () => () => {
    started++;
    return later(null, 20);
  });
  const done = runWithLimit(tasks, 2);
  await later(null, 5);
  assert.equal(started, 2);
  await done;
  assert.equal(started, 5);
});

test('runWithLimit: rejects if a task fails', async () => {
  const tasks = [() => later(1, 5), () => fail('task failed', 5)];
  await assert.rejects(runWithLimit(tasks, 2), { message: 'task failed' });
});
