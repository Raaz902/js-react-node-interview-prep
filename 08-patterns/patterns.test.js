const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter, LRUCache } = require(process.env.SOLUTION ? './solution' : './exercise');

test('EventEmitter: on + emit with args, in order', () => {
  const e = new EventEmitter();
  const log = [];
  e.on('msg', (a, b) => log.push(`first ${a} ${b}`));
  e.on('msg', (a) => log.push(`second ${a}`));
  assert.equal(e.emit('msg', 'x', 'y'), true);
  assert.deepEqual(log, ['first x y', 'second x']);
});

test('EventEmitter: emit with no listeners returns false', () => {
  assert.equal(new EventEmitter().emit('nothing'), false);
});

test('EventEmitter: off removes a listener', () => {
  const e = new EventEmitter();
  let calls = 0;
  const fn = () => calls++;
  e.on('a', fn);
  e.emit('a');
  e.off('a', fn);
  assert.equal(e.emit('a'), false);
  assert.equal(calls, 1);
});

test('EventEmitter: off on unknown event does not throw', () => {
  const e = new EventEmitter();
  assert.doesNotThrow(() => e.off('none', () => {}));
});

test('EventEmitter: once runs only once', () => {
  const e = new EventEmitter();
  let calls = 0;
  e.once('a', () => calls++);
  e.emit('a');
  e.emit('a');
  assert.equal(calls, 1);
});

test('EventEmitter: off can remove a once-listener before it fires', () => {
  const e = new EventEmitter();
  let calls = 0;
  const fn = () => calls++;
  e.once('a', fn);
  e.off('a', fn);
  e.emit('a');
  assert.equal(calls, 0);
});

test('EventEmitter: a listener removing itself does not skip others', () => {
  const e = new EventEmitter();
  const log = [];
  e.once('a', () => log.push(1));
  e.on('a', () => log.push(2));
  e.emit('a');
  assert.deepEqual(log, [1, 2]);
});

test('EventEmitter: methods chain', () => {
  const e = new EventEmitter();
  const fn = () => {};
  assert.equal(e.on('a', fn), e);
  assert.equal(e.off('a', fn), e);
  assert.equal(e.once('a', fn), e);
});

test('LRUCache: get / put basics', () => {
  const c = new LRUCache(2);
  c.put('a', 1);
  c.put('b', 2);
  assert.equal(c.get('a'), 1);
  assert.equal(c.get('missing'), -1);
});

test('LRUCache: evicts the least recently used', () => {
  const c = new LRUCache(2);
  c.put('a', 1);
  c.put('b', 2);
  c.get('a'); // a is now most recent, b is least
  c.put('c', 3); // evicts b
  assert.equal(c.get('b'), -1);
  assert.equal(c.get('a'), 1);
  assert.equal(c.get('c'), 3);
});

test('LRUCache: updating a key refreshes it and does not grow the size', () => {
  const c = new LRUCache(2);
  c.put('a', 1);
  c.put('b', 2);
  c.put('a', 10); // update, a is now most recent
  c.put('c', 3); // evicts b
  assert.equal(c.get('a'), 10);
  assert.equal(c.get('b'), -1);
  assert.equal(c.get('c'), 3);
});

test('LRUCache: capacity 1', () => {
  const c = new LRUCache(1);
  c.put('a', 1);
  c.put('b', 2);
  assert.equal(c.get('a'), -1);
  assert.equal(c.get('b'), 2);
});
