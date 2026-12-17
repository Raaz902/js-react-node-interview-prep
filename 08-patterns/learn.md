# Events: DOM Events, EventEmitter & the LRU Cache

> **In one line:** an event system lets one part of the code say *"this happened!"* and any number of other parts react, without knowing about each other.

---

## Part 1: The observer pattern 📢

Like a YouTube channel:

- You **subscribe** (`on`)
- The channel **publishes** a video (`emit`)
- Every subscriber gets **notified**
- You can **unsubscribe** (`off`)

The channel doesn't need to know who you are. That's **loose coupling**.

JS uses this pattern everywhere: DOM events, Node's `EventEmitter`, Redux, WebSockets.

---

## Part 2: DOM events in the browser 🖱️

### Listening

```js
const button = document.querySelector('#buy');

function handleClick(event) {
  console.log('clicked!', event.target);
}

button.addEventListener('click', handleClick);    // subscribe
button.removeEventListener('click', handleClick); // unsubscribe
```

> ⚠️ To remove a listener, pass the **same function reference**. An inline arrow can't be removed later.

### The `event` object

| Property / method | What it does |
|---|---|
| `event.target` | the element that was **actually** clicked |
| `event.currentTarget` | the element the listener is **attached to** |
| `event.preventDefault()` | stop the browser's default action (form submit, link navigation) |
| `event.stopPropagation()` | stop the event from travelling further |

---

## Part 3: Event propagation (very common interview topic) 🎯

When you click a button inside a div inside the body, **all of them** get a chance to handle the click. The event travels in 3 phases:

```
        1. CAPTURE ⬇️              3. BUBBLE ⬆️
        ─────────────              ───────────
          document                   document
             │                          ▲
           body                       body
             │                          ▲
            div                        div
             │                          ▲
             └──────▶ 2. TARGET: button ┘
```

1. **Capturing:** from the top down to the target.
2. **Target:** at the clicked element.
3. **Bubbling:** from the target back **up** to the top.

By default, listeners run in the **bubbling** phase.

```js
div.addEventListener('click', () => console.log('div'));
button.addEventListener('click', () => console.log('button'));

// Click the button →
// button
// div       ← the event bubbled up
```

To listen during capture instead:

```js
div.addEventListener('click', handler, { capture: true });
```

### Stopping it

```js
button.addEventListener('click', (e) => {
  e.stopPropagation(); // div won't hear about this click
});
```

---

## Part 4: Event delegation ⭐

**Problem:** a list with 1000 items. Adding 1000 listeners is slow, and new items need new listeners.

**Solution:** put **one** listener on the parent. Clicks bubble up to it, and `event.target` tells you which item was clicked.

```html
<ul id="todo-list">
  <li data-id="1">Buy milk</li>
  <li data-id="2">Study JS</li>
</ul>
```

```js
document.querySelector('#todo-list').addEventListener('click', (e) => {
  const item = e.target.closest('li');   // the li that was clicked (or contains the click)
  if (!item) return;
  console.log('clicked todo', item.dataset.id);
});
```

✅ One listener. ✅ Works for items added later. ✅ Less memory.

> 🗣️ "Event delegation uses bubbling: attach one listener to a parent and use `event.target` to find which child was clicked."

---

## Part 5: Node's EventEmitter 🟢

Node has the same pattern built in:

```js
const EventEmitter = require('node:events');

const shop = new EventEmitter();

shop.on('order', (item, qty) => {
  console.log(`📦 Ship ${qty} × ${item}`);
});
shop.on('order', (item) => {
  console.log(`📧 Email receipt for ${item}`);
});
shop.once('order', () => {
  console.log('🎉 First order ever!');  // runs only once
});

shop.emit('order', 'book', 2);
// 📦 Ship 2 × book
// 📧 Email receipt for book
// 🎉 First order ever!

shop.emit('order', 'pen', 1);
// 📦 Ship 1 × pen
// 📧 Email receipt for pen
```

Streams, HTTP servers and sockets in Node are all EventEmitters underneath.

### How it works inside (you'll build this)

It's just an object mapping **event name → list of functions**:

```js
{
  order: [shipFn, emailFn],
  cancel: [refundFn],
}
```

- `on` → push the function into the list
- `off` → remove it from the list
- `emit` → loop over the list and call each one with the arguments
- `once` → wrap the function so it removes itself after the first run

---

## Part 6: LRU cache 🗂️

**LRU = Least Recently Used.** A cache with a size limit. When it's full, throw out the item that hasn't been used for the longest time.

Think of your phone's **recent apps**: open an app → it moves to the front. Too many → the oldest one closes.

```
capacity = 3

put A      [A]
put B      [A, B]
put C      [A, B, C]
get A      [B, C, A]     ← A used, moves to the "recent" end
put D      [C, A, D]     ← full! B was least recent → evicted
```

### The JS trick: `Map` keeps insertion order

- **Use a key** → delete it and set it again (moves it to the end).
- **Evict** → the **first** key in the Map is the oldest.

```js
map.delete(key);
map.set(key, value);                    // now the most recent

const oldest = map.keys().next().value; // least recent
```

Both operations are **O(1)**: fast no matter how big the cache is.

> 🗣️ Follow-up: *"Without Map?"* → a hash map plus a **doubly linked list**. Move nodes to the head when used; remove from the tail when full.

---

## ✅ Key takeaways

- **Observer pattern** = subscribe / emit / unsubscribe, with loose coupling.
- DOM events go **capture ⬇️ → target → bubble ⬆️**. Listeners default to bubbling.
- `preventDefault` stops the browser's action; `stopPropagation` stops the travel.
- **Event delegation** = one listener on the parent + `event.target`.
- **EventEmitter** = a map of event name → list of listeners.
- **LRU cache** = evict the least recently used; `Map` order makes it easy.

---

➡️ **Next:** `exercise.js` (this topic has no `questions.md`).
