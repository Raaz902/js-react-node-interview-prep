/**
 * 1. EventEmitter (the observer / pub-sub pattern)
 *
 *   const e = new EventEmitter();
 *   const onMsg = (text) => console.log('got', text);
 *   e.on('msg', onMsg);
 *   e.emit('msg', 'hello');   // logs 'got hello', returns true
 *   e.off('msg', onMsg);
 *   e.emit('msg', 'again');   // nothing, returns false
 *
 * Methods:
 *   on(event, listener)      add a listener. Return `this` so calls can chain.
 *   off(event, listener)     remove that listener. Return `this`.
 *   once(event, listener)    listener runs on the next emit only, then is removed.
 *                            off(event, listener) must also remove a once-listener.
 *   emit(event, ...args)     call every listener for the event, in the order added,
 *                            with args. Return true if there were listeners, else false.
 *
 * Gotcha: if a listener removes itself during emit, the other listeners
 * must still run. Loop over a COPY of the listener list.
 */
class EventEmitter {
  on(event, listener) {
    throw new Error('Not implemented');
  }

  off(event, listener) {
    throw new Error('Not implemented');
  }

  once(event, listener) {
    throw new Error('Not implemented');
  }

  emit(event, ...args) {
    throw new Error('Not implemented');
  }
}

/**
 * 2. LRUCache (Least Recently Used cache)
 *
 *   const cache = new LRUCache(2);
 *   cache.put('a', 1);
 *   cache.put('b', 2);
 *   cache.get('a');      // 1 -> 'a' is now the most recently used
 *   cache.put('c', 3);   // full: evicts 'b' (least recently used)
 *   cache.get('b');      // -1
 *
 * get(key)        value, or -1 if missing. Marks key as most recently used.
 * put(key, value) insert or update. Marks key as most recently used.
 *                 If over capacity, remove the least recently used key.
 * Both should be O(1).
 *
 * Hint: a Map remembers insertion order. Deleting and re-setting a key
 * moves it to the end. map.keys().next().value is the oldest key.
 */
class LRUCache {
  constructor(capacity) {
    throw new Error('Not implemented');
  }

  get(key) {
    throw new Error('Not implemented');
  }

  put(key, value) {
    throw new Error('Not implemented');
  }
}

module.exports = { EventEmitter, LRUCache };
