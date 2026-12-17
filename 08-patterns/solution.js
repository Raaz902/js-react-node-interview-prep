class EventEmitter {
  #events = new Map(); // event name -> array of listeners

  on(event, listener) {
    if (!this.#events.has(event)) this.#events.set(event, []);
    this.#events.get(event).push(listener);
    return this;
  }

  off(event, listener) {
    const listeners = this.#events.get(event);
    if (!listeners) return this;
    // match the listener itself, or a once-wrapper around it
    const i = listeners.findIndex((l) => l === listener || l.original === listener);
    if (i !== -1) listeners.splice(i, 1);
    if (listeners.length === 0) this.#events.delete(event);
    return this;
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener.apply(this, args);
    };
    wrapper.original = listener;
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    const listeners = this.#events.get(event);
    if (!listeners || listeners.length === 0) return false;
    for (const listener of [...listeners]) {
      listener.apply(this, args);
    }
    return true;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key); // move to the end = most recently used
    this.map.set(key, value);
    return value;
  }

  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value; // first key = least recently used
      this.map.delete(oldest);
    }
  }
}

// Follow-up interviewers ask: "do it without relying on Map order".
// Answer: a hash map (key -> node) plus a doubly linked list of nodes.
// Move a node to the head on every get/put; evict from the tail.

module.exports = { EventEmitter, LRUCache };
