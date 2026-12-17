# React: Tricky Questions

## Part A: What happens?

### Q1. Three updates in a row

```jsx
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

After one click, what is `count`?

<details><summary>Answer</summary>

`1`. In this render `count` is `0`, so all three calls say "set to 1". With `setCount((c) => c + 1)` three times, it becomes `3`.
</details>

### Q2. Logging after setState

```jsx
function handleClick() {
  setCount(count + 1);
  console.log(count);
}
```

<details><summary>Answer</summary>

Logs the **old** value. State updates are scheduled for the next render; `count` is a constant inside the current render. Need the new value? Compute it first: `const next = count + 1; setCount(next); console.log(next);`
</details>

### Q3. Render and effect order

```jsx
function Child() {
  console.log('child render');
  useEffect(() => console.log('child effect'));
  return null;
}
function Parent() {
  console.log('parent render');
  useEffect(() => console.log('parent effect'));
  return <Child />;
}
```

<details><summary>Answer</summary>

`parent render`, `child render`, `child effect`, `parent effect`. Rendering goes top-down; effects run **after** the whole tree commits, children first (bottom-up). (In dev StrictMode you'll see extra logs.)
</details>

### Q4. The interval that gets stuck

```jsx
const [count, setCount] = useState(0);
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);
  return () => clearInterval(id);
}, []);
```

<details><summary>Answer</summary>

It shows `1` and stays there. The effect ran once, so its callback always sees `count = 0` (a **stale closure**) and keeps setting it to 1. Fix: `setCount((c) => c + 1)`.
</details>

### Q5. Mutating state

```jsx
const [items, setItems] = useState(['a']);
function add() {
  items.push('b');
  setItems(items);
}
```

<details><summary>Answer</summary>

The UI doesn't update. It's the **same array reference**, so React sees no change and skips the render. Use `setItems([...items, 'b'])`.
</details>

### Q6. The rendered 0

```jsx
const [messages, setMessages] = useState([]);
return <div>{messages.length && <Badge count={messages.length} />}</div>;
```

<details><summary>Answer</summary>

It shows a literal **`0`** on screen. `0 && x` evaluates to `0`, and React renders numbers. Use `messages.length > 0 && ...` or a ternary.
</details>

### Q7. Infinite loop

```jsx
function Users() {
  const [users, setUsers] = useState([]);
  const filters = { active: true };

  useEffect(() => {
    fetchUsers(filters).then(setUsers);
  }, [filters]);
}
```

<details><summary>Answer</summary>

**An infinite loop.** `filters` is a **new object** every render, so the dependency always "changes" → the effect runs → `setUsers` → re-render → new `filters` → ... Fix: move it outside the component, use primitive deps (`[filters.active]`), or `useMemo`.
</details>

### Q8. memo that doesn't work

```jsx
const Child = React.memo(({ onClick }) => <button onClick={onClick}>Hi</button>);

function Parent() {
  const [n, setN] = useState(0);
  return <Child onClick={() => console.log('hi')} />;
}
```

Does `Child` re-render when `n` changes?

<details><summary>Answer</summary>

**Yes.** The arrow function is a new reference every render, so memo's shallow comparison fails. Wrap it in `useCallback(() => ..., [])`.
</details>

### Q9. Index as key

A list of inputs uses `key={index}`. The user types into row 1, then you delete row 0. What happens?

<details><summary>Answer</summary>

The typed text appears in the **wrong row**. React matches by key: key `0` still exists (now showing the old row 1's data), so the DOM input and its state stay in position 0 while the data shifts. Use stable ids.
</details>

### Q10. Conditional hook

```jsx
function Profile({ user }) {
  if (!user) return null;
  const [tab, setTab] = useState('posts');
}
```

<details><summary>Answer</summary>

Breaks the **rules of hooks**: when `user` goes from null to a value, the number of hooks called changes between renders. React throws "Rendered more hooks than during the previous render". Call hooks before any early return.
</details>

### Q11. Effect runs twice

"My `useEffect(() => {...}, [])` runs twice and my API gets called two times!" Why?

<details><summary>Answer</summary>

`<StrictMode>` in **development** mounts → unmounts → re-mounts to reveal missing cleanups. Production runs it once. Don't "fix" it by removing StrictMode: add cleanup (abort the fetch / ignore stale results) or use a data library.
</details>

### Q12. Setting the same value

```jsx
const [name, setName] = useState('Ana');
setName('Ana');
```

Does the component re-render?

<details><summary>Answer</summary>

Usually **no**: React compares with `Object.is` and bails out. (It may render once more before bailing out, but children and effects won't run.) This is also why the mutated array in Q5 doesn't update.
</details>

### Q13. Who re-renders?

```jsx
function App() {
  const [n, setN] = useState(0);
  return (
    <>
      <button onClick={() => setN(n + 1)}>+</button>
      <Header />   {/* no props */}
    </>
  );
}
```

Does `Header` re-render on click?

<details><summary>Answer</summary>

**Yes.** When a parent re-renders, all its children re-render by default, props or not. Wrap it in `React.memo(Header)` to skip, or move the state down into a smaller component.
</details>

### Q14. Reading state in an async callback

```jsx
const [count, setCount] = useState(0);
function handleClick() {
  setTimeout(() => alert(count), 3000);
}
```

You click (count is 0), then quickly press "+" 5 times. What does the alert show?

<details><summary>Answer</summary>

`0`. The timeout closes over the `count` from the render where you clicked. To read the latest value, keep it in a ref (`countRef.current`).
</details>

---

## Part B: Build it (common live-coding tasks)

Try each yourself first, then check.

### B1. `useDebounce(value, delay)`

<details><summary>Solution</summary>

```jsx
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // value changed before delay → cancel
  }, [value, delay]);
  return debounced;
}

// usage
const debouncedQuery = useDebounce(query, 500);
useEffect(() => { if (debouncedQuery) search(debouncedQuery); }, [debouncedQuery]);
```
</details>

### B2. `usePrevious(value)`

<details><summary>Solution</summary>

```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value; // runs after render, so during render it's still the old one
  }, [value]);
  return ref.current;
}
```
</details>

### B3. `useFetch(url)` with loading / error / cancel

<details><summary>Solution</summary>

```jsx
function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
  }, [url]);

  return state;
}
```
</details>

### B4. `useLocalStorage(key, initial)`

<details><summary>Solution</summary>

```jsx
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
```
</details>

### B5. Todo list (add, toggle, delete)

<details><summary>Solution</summary>

```jsx
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos((t) => [...t, { id: crypto.randomUUID(), text, done: false }]);
    setText('');
  }
  const toggle = (id) =>
    setTodos((t) => t.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  const remove = (id) => setTodos((t) => t.filter((todo) => todo.id !== id));

  return (
    <form onSubmit={add}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
            <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>{todo.text}</span>
            <button type="button" onClick={() => remove(todo.id)}>✕</button>
          </li>
        ))}
      </ul>
    </form>
  );
}
```
</details>

### B6. Search with debounce + cancel stale requests

<details><summary>Solution</summary>

```jsx
function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debounced = useDebounce(query, 400);

  useEffect(() => {
    if (!debounced) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    fetch(`/api/search?q=${encodeURIComponent(debounced)}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setResults)
      .catch(() => {});
    return () => controller.abort();
  }, [debounced]);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>{results.map((r) => <li key={r.id}>{r.name}</li>)}</ul>
    </>
  );
}
```
</details>

---

## Explain-it questions

- Virtual DOM and reconciliation. Why are keys important?
- Props vs state. What is lifting state up?
- When does a component re-render? How do you prevent unnecessary re-renders?
- `useMemo` vs `useCallback` vs `React.memo`.
- `useEffect` vs `useLayoutEffect`. What is the cleanup function for?
- Controlled vs uncontrolled components.
- Context vs Redux. When would you use each?
- What are the rules of hooks, and why do they exist?
- What is an error boundary? What can't it catch?
- CSR vs SSR vs SSG. What is hydration?
- What are Server Components?
