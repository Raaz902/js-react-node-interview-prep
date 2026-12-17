# React

> **In one line:** you describe **what** the UI should look like for the current state, and React figures out **how** to update the page.

---

## 1. Core ideas 💡

- **Declarative:** describe the result; React handles the DOM.
- **Components:** UI is built from small, reusable functions.
- **One-way data flow:** data goes **down** (parent → child) through props.
- **UI = f(state):** same state → same UI.

```jsx
function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}

<Welcome name="Ana" />
```

---

## 2. JSX 🧩

JSX looks like HTML but is **JavaScript**. It compiles to function calls:

```jsx
<h1 className="title">Hi {name}</h1>
// becomes roughly:
jsx('h1', { className: 'title', children: ['Hi ', name] })  // (older: React.createElement)
```

Rules:
- Return **one root** element (use a Fragment `<>...</>` to avoid extra divs).
- `className` not `class`, `htmlFor` not `for`, camelCase events (`onClick`).
- `{}` holds **expressions** only: no `if` or `for` inside. Use a ternary, `&&`, or `map`.

```jsx
{isLoggedIn ? <Logout /> : <Login />}
{items.length > 0 && <List items={items} />}
{items.map((item) => <Item key={item.id} {...item} />)}
```

> ⚠️ `{count && <p>New!</p>}` renders **`0`** when `count` is 0. Use `{count > 0 && ...}`.

---

## 3. Virtual DOM & reconciliation 🔄

Changing the real DOM is slow. React keeps a lightweight **virtual DOM**: a JS object copy of the UI.

```
State changes
   ↓
Component re-runs → new virtual DOM
   ↓
DIFF: compare with the previous virtual DOM   ← "reconciliation"
   ↓
Apply ONLY the differences to the real DOM    ← "commit"
```

### The diffing rules

1. **Different element type** (`<div>` → `<span>`, `<A>` → `<B>`) → throw away the old subtree and build a new one (state is lost).
2. **Same type** → keep the DOM node and update only the changed attributes.
3. **Lists** → match items using **`key`**.

---

## 4. Keys 🔑

Keys tell React **which item is which** between renders.

```jsx
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)} // ✅ stable unique id
```

### Why not the index?

```
Before:  [0: Apple] [1: Banana] [2: Cherry]
Delete Apple:
After:   [0: Banana] [1: Cherry]
```

With `key={index}`, React thinks item **0** still exists (it just "changed" from Apple to Banana), and item **2** was deleted. Any state inside the items (input text, checkboxes) ends up on the **wrong rows** 🐛.

> ✅ Index keys are OK only if the list never reorders, filters or has items inserted.

Bonus trick: changing a component's `key` **resets** it completely: `<Form key={userId} />`.

---

## 5. Props vs state

| | Props | State |
|---|---|---|
| Comes from | the parent | the component itself |
| Can the component change it? | ❌ read-only | ✅ via its setter |
| Changing it causes a re-render? | when the parent passes new props | ✅ |

**Lifting state up:** when two siblings need the same data, move the state to their **closest common parent** and pass it down.

---

## 6. `useState` 🎛️

```jsx
const [count, setCount] = useState(0);
```

### State updates are NOT immediate

```jsx
function handleClick() {
  setCount(count + 1);
  console.log(count); // still the OLD value!
}
```

`setCount` **schedules** a re-render. `count` is a constant for this render: it never changes inside it.

### Batching & functional updates

```jsx
// ❌ all three read the same `count` (say 0) → result: 1
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// ✅ each gets the latest value → result: 3
setCount((c) => c + 1);
setCount((c) => c + 1);
setCount((c) => c + 1);
```

> ✅ **If the new state depends on the old state, use the function form.**

React 18+ **batches** all updates in the same event (even in timeouts and promises) into **one** re-render.

### Never mutate state

React compares by **reference**. Same reference = "nothing changed" = no re-render.

```jsx
// ❌ mutation: same array, React may skip the update
items.push(newItem);
setItems(items);

// ✅ new array / object
setItems([...items, newItem]);                           // add
setItems(items.filter((i) => i.id !== id));              // remove
setItems(items.map((i) => (i.id === id ? { ...i, done: true } : i))); // update
setUser({ ...user, address: { ...user.address, city: 'Pune' } });     // nested
```

### Lazy initial state

```jsx
const [data, setData] = useState(() => expensiveCompute()); // runs only on the first render
```

---

## 7. When does a component re-render? 🔁

1. Its **state** changes.
2. Its **parent re-renders** (even if the props didn't change!).
3. A **context** it uses changes.

> 💡 "Re-render" means the function runs again. The real DOM is touched **only** where the output differs.

---

## 8. `useEffect` ⚡

For **side effects**: fetching, subscriptions, timers, manual DOM work. It runs **after** React paints the screen.

```jsx
useEffect(() => {
  // effect
  return () => {
    // cleanup (optional)
  };
}, [dependencies]);
```

### The dependency array

| Deps | Runs |
|---|---|
| none: `useEffect(fn)` | after **every** render |
| `[]` | once, after the first render (mount) |
| `[a, b]` | after mount and whenever `a` or `b` changes |

### Cleanup

Runs **before the effect runs again**, and on **unmount**.

```jsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id); // ✅ no leak
}, []);
```

### Fetching data the safe way

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/users/${id}`, { signal: controller.signal })
    .then((res) => res.json())
    .then(setUser)
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err);
    });

  return () => controller.abort(); // id changed or unmounted → cancel the old request
}, [id]);
```

This avoids **race conditions**, where an old, slow response overwrites a newer one.

### Why does my effect run twice? 🤔

In development, `<StrictMode>` mounts, unmounts and re-mounts each component to help you find **missing cleanups**. It doesn't happen in production.

### `useLayoutEffect`

Same as `useEffect`, but runs **before** the browser paints. Use it to measure the DOM and avoid flicker. Rarely needed.

### ❌ You might not need an effect

```jsx
// ❌ deriving state with an effect
const [fullName, setFullName] = useState('');
useEffect(() => setFullName(first + ' ' + last), [first, last]);

// ✅ just compute it during render
const fullName = first + ' ' + last;
```

---

## 9. Stale closures 🥶

Every render has its **own** props and state. A function created in render 1 sees render 1's values forever.

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // ❌ `count` is always 0 here → stuck at 1
    }, 1000);
    return () => clearInterval(id);
  }, []); // effect only created once, during render 1
}
```

**Fixes:** `setCount((c) => c + 1)`, or add `count` to the deps, or keep the latest value in a ref.

---

## 10. `useRef` 📌

A box `{ current: value }` that **persists across renders** and **does not cause a re-render** when changed.

```jsx
// 1. Access a DOM element
const inputRef = useRef(null);
<input ref={inputRef} />;
inputRef.current.focus();

// 2. Keep a mutable value (timer ids, previous values, render counts)
const timerRef = useRef(null);
timerRef.current = setTimeout(...);
```

| | `useState` | `useRef` |
|---|---|---|
| Changing it re-renders | ✅ | ❌ |
| Value updates | on the next render | immediately |
| Use for | what's shown on screen | DOM nodes, timers, "behind the scenes" values |

---

## 11. Performance: `memo`, `useMemo`, `useCallback` 🚀

### `React.memo`: skip re-rendering if the props are the same

```jsx
const Row = React.memo(function Row({ item, onSelect }) { ... });
```

It compares props **shallowly** (`===` per prop). Here's the catch:

```jsx
function List() {
  const handleSelect = (id) => { ... }; // ❌ new function every render
  return <Row item={item} onSelect={handleSelect} />; // so memo never helps
}
```

### `useCallback`: keep the same function between renders

```jsx
const handleSelect = useCallback((id) => { ... }, []); // ✅ same reference
```

### `useMemo`: cache an expensive **value**

```jsx
const sorted = useMemo(() => bigList.toSorted(compare), [bigList]);
```

| Hook | Caches | Use when |
|---|---|---|
| `React.memo` | a component's render | it re-renders often with the same props |
| `useMemo` | a computed **value** | the calculation is expensive, or an object/array is passed to a memo child |
| `useCallback` | a **function** | it's passed to a memo child or used as an effect dependency |

> ⚠️ Don't wrap everything: memoization has a cost too. Measure first (React DevTools Profiler). The **React Compiler** can now add memoization automatically.

---

## 12. Context & prop drilling 🌊

**Prop drilling** = passing props through many components that don't need them, just to reach a deep child.

**Context** lets any child read a value directly:

```jsx
const ThemeContext = createContext('light');

function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}

function Button() {
  const { theme } = useContext(ThemeContext); // no props needed
  return <button className={theme}>OK</button>;
}
```

> ⚠️ When the context value changes, **every** component using it re-renders. Split contexts and memoize the value object.

Good for: theme, logged-in user, language. Not great for fast-changing data.

---

## 13. `useReducer` & Redux 🗃️

### `useReducer`: for complex state logic

```jsx
function reducer(state, action) {
  switch (action.type) {
    case 'add':    return [...state, action.todo];
    case 'remove': return state.filter((t) => t.id !== action.id);
    default:       return state;
  }
}

const [todos, dispatch] = useReducer(reducer, []);
dispatch({ type: 'add', todo: { id: 1, text: 'Learn React' } });
```

### Redux flow

```
UI ──dispatch(action)──▶ Reducer(state, action) ──▶ new State ──▶ UI re-renders
```

- **Store:** one central state object.
- **Action:** `{ type: 'cart/add', payload: item }`, describing what happened.
- **Reducer:** a **pure** function `(state, action) => newState`.
- **Redux Toolkit** (RTK) is the modern way: `createSlice`, Immer built in, and RTK Query for fetching.

### Which one?

| Need | Use |
|---|---|
| Local UI state | `useState` |
| Complex local logic | `useReducer` |
| A few global values (theme, user) | Context |
| Large shared app state, devtools, middleware | Redux Toolkit / Zustand |
| **Server data** (fetching, caching, refetching) | TanStack Query / RTK Query |

---

## 14. Forms: controlled vs uncontrolled 📝

```jsx
// Controlled: React state is the source of truth
const [email, setEmail] = useState('');
<input value={email} onChange={(e) => setEmail(e.target.value)} />

// Uncontrolled: the DOM holds the value; read it with a ref when needed
const emailRef = useRef();
<input defaultValue="" ref={emailRef} />
// on submit: emailRef.current.value
```

| | Controlled | Uncontrolled |
|---|---|---|
| Source of truth | React state | the DOM |
| Instant validation / formatting | ✅ easy | harder |
| Re-renders on every keystroke | yes | no |

---

## 15. Custom hooks & the rules of hooks 🪝

A **custom hook** is a function starting with `use` that calls other hooks, so you can **reuse logic**.

```jsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

const width = useWindowWidth(); // in any component
```

### Rules of hooks

1. Only call hooks at the **top level**: not inside `if`, loops or nested functions.
2. Only call hooks from **React components or custom hooks**.

**Why?** React identifies each hook by its **call order**. A hook inside an `if` changes the order between renders, so the state gets mixed up.

---

## 16. Class lifecycle ↔ hooks 🔁

| Class component | Hooks equivalent |
|---|---|
| `constructor` / `this.state` | `useState` |
| `componentDidMount` | `useEffect(fn, [])` |
| `componentDidUpdate` | `useEffect(fn, [deps])` |
| `componentWillUnmount` | the cleanup returned from `useEffect` |
| `shouldComponentUpdate` | `React.memo` |
| `componentDidCatch` | ❌ no hook: still needs a class (error boundary) |

---

## 17. More must-know features 🧰

### Error boundaries

Catch render errors in the components below them and show a fallback UI instead of a blank screen.

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { logError(error, info); }
  render() {
    return this.state.hasError ? <h2>Something went wrong.</h2> : this.props.children;
  }
}
```

They **don't** catch errors in event handlers, async code (timeouts, fetch), or the boundary itself. (Libraries like `react-error-boundary` wrap this for you.)

### Code splitting: `lazy` + `Suspense`

```jsx
const Settings = React.lazy(() => import('./Settings'));

<Suspense fallback={<Spinner />}>
  <Settings />
</Suspense>
```

### Portals

Render a child somewhere else in the DOM (modals, tooltips), while events still bubble through the React tree:

```jsx
createPortal(<Modal />, document.getElementById('modal-root'));
```

### Fragments

`<>...</>` or `<Fragment key={id}>`: group elements without adding a DOM node.

### Reuse patterns

| Pattern | Idea | Today |
|---|---|---|
| **Composition** (`children`) | pass components into components | ✅ first choice |
| **HOC** | `withAuth(Component)` returns a wrapped component | older code |
| **Render props** | `<Mouse render={(pos) => ...} />` | older code |
| **Custom hooks** | share logic, not UI | ✅ the modern way |

### Synthetic events

React wraps native events in a `SyntheticEvent` with the same API in every browser. Listeners are attached at the **root** (event delegation!).

---

## 18. Modern React (18 & 19) 🆕

| Feature | What it does |
|---|---|
| Automatic batching | multiple `setState`s anywhere → one render |
| `useTransition` | mark an update as **non-urgent** so typing stays smooth |
| `useDeferredValue` | show a slightly old value while the new one renders |
| `useId` | stable unique ids (for accessibility attributes) |
| **Server Components** | components that run **only on the server**: no state/effects, zero JS sent to the client |
| `'use client'` | marks a component that needs interactivity (state, effects, handlers) |
| Actions / `useActionState` / `useOptimistic` (19) | simpler form submissions and optimistic UI |
| `use()` (19) | read a promise or context during render |
| `ref` as a prop (19) | no more `forwardRef` |

### Rendering strategies (Next.js)

| | Where HTML is built | When | Good for |
|---|---|---|---|
| **CSR** | browser | at runtime | dashboards behind a login |
| **SSR** | server | on **every request** | personalized, SEO-critical pages |
| **SSG** | server | at **build** time | blogs, docs, marketing |
| **ISR** | server | build time + re-generated every N seconds | product pages |

**Hydration** = React attaching event handlers to the server-rendered HTML so it becomes interactive.

---

## ✅ Key takeaways

- React re-runs components when state, the parent, or context changes, then updates **only the DOM differences**.
- `setState` is **async + batched**. Use `setX(prev => ...)` when the new value depends on the old one.
- **Never mutate** state: create new arrays and objects.
- Use **stable keys** (ids), not indexes, for dynamic lists.
- `useEffect` = side effects + cleanup. Watch the dependency array and **stale closures**.
- `useRef` = persists without re-rendering.
- `memo` / `useMemo` / `useCallback` are about **reference equality**. Use them when measured.
- Hooks rely on **call order**: no hooks in conditions or loops.

## 🗣️ How to answer "What is the virtual DOM?"

> "It's a lightweight JS representation of the UI. When state changes, React re-renders components into a new virtual DOM tree, diffs it against the previous one (reconciliation), and applies only the minimal changes to the real DOM. Keys help it match list items efficiently."

---

➡️ **Next:** `questions.md`.
