# React: Advanced & Performance

> **In one line:** at 5 years, interviewers expect you to know **how** React renders, **why** it re-renders, and **how to keep a big app fast**.

Read [13-react/learn.md](../13-react/learn.md) first. This lesson builds on it.

---

## 1. What happens when a component re-renders? 🔁

A re-render is **React calling your component function again**. It is not the same as updating the DOM.

```
1. Trigger   → setState / parent re-rendered / context changed
2. Render    → React calls your function, gets new JSX (a new virtual DOM tree)
3. Diff      → compares the new tree with the old one (reconciliation)
4. Commit    → applies ONLY the differences to the real DOM
5. Effects   → useLayoutEffect (before paint) → browser paints → useEffect (after paint)
```

> 💡 **Key line for interviews:** "Render is cheap-ish, commit is expensive. A re-render does not mean the DOM changed. React only touches the DOM nodes that actually differ."

During a re-render:
- All local variables and functions are **created again**.
- State and refs **keep their values** (React stores them outside your function).
- **All children re-render too** by default, even if their props didn't change.

---

## 2. Reconciliation & Fiber 🧬

### Reconciliation: the diffing rules

Comparing two trees perfectly is O(n³). React uses two shortcuts to make it **O(n)**:

| Rule | Meaning |
|---|---|
| Different element type → rebuild | `<div>` became `<span>`, or `<A>` became `<B>` → old subtree destroyed (state lost), new one created |
| Same type → update | keep the DOM node, update only the changed attributes |
| Lists use `key` | keys tell React which item is which, so it can move items instead of recreating them |

```jsx
// ❌ state of <Counter> is lost every toggle: the parent type changes
{isAdmin ? <div><Counter /></div> : <section><Counter /></section>}
```

### Fiber: the engine behind it (React 16+)

**Fiber** is React's reconciliation engine. Each component is a **fiber**: a small object holding its type, props, state and links to parent/child/sibling.

| Old stack reconciler | Fiber |
|---|---|
| Recursive, **cannot stop** once started | Work split into **units**, can **pause, resume, abort** |
| Big update → frozen UI | Urgent work (typing) can interrupt less urgent work |
| No priorities | **Priorities / lanes** |

Fiber works in two phases:

| Phase | Can be interrupted? | What it does |
|---|---|---|
| **Render phase** | ✅ yes | calls components, builds the work-in-progress tree, diffs |
| **Commit phase** | ❌ no | applies DOM changes, runs effects, all at once |

> 🗣️ **Interview answer:** "Fiber is React's reconciler since React 16. It breaks rendering into small units of work so React can pause and prioritise, for example keeping typing smooth while a large list renders. It's what makes concurrent features like `useTransition` possible."

---

## 3. `useEffect` vs `useLayoutEffect` ⏱️

| | `useEffect` | `useLayoutEffect` |
|---|---|---|
| Runs | **after** the browser paints | **after DOM update, before paint** |
| Blocks painting? | ❌ no | ✅ yes (synchronous) |
| Use for | data fetching, subscriptions, logging, timers | **measuring the DOM** (size/position) and fixing layout before the user sees it |
| Default choice | ✅ always start here | only when you see a flicker |

```jsx
function Tooltip({ targetRect }) {
  const ref = useRef();
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const height = ref.current.getBoundingClientRect().height;
    setTop(targetRect.top - height); // fixed before paint → no flicker
  }, [targetRect]);

  return <div ref={ref} style={{ top }}>Hi</div>;
}
```

> ⚠️ With `useEffect` here, the user would see the tooltip in the wrong place for one frame, then jump.

---

## 4. What causes unnecessary re-renders? 🐌

| Cause | Example | Fix |
|---|---|---|
| Parent re-renders | any state change in the parent | `React.memo` on the child, or move state down |
| New object/array prop every render | `<Chart options={{ color: 'red' }} />` | `useMemo`, or define it outside the component |
| New function prop every render | `<Row onClick={() => select(id)} />` | `useCallback` (+ `memo` on the child) |
| Context value changes | `value={{ user, setUser }}` creates a new object every render | `useMemo` the value; split contexts |
| State too high up | form input state in `App` → whole app re-renders on each keystroke | **move state down** to where it's used |
| Index as key in a changing list | items re-mount, state gets mixed up | stable ids as keys |
| Storing derived data in state | `fullName` stored + synced in an effect | compute it during render |

### Move state down / lift content up (no memo needed)

```jsx
// ❌ typing re-renders <ExpensiveTree />
function App() {
  const [text, setText] = useState('');
  return <><input value={text} onChange={e => setText(e.target.value)} /><ExpensiveTree /></>;
}

// ✅ state lives in its own component
function SearchBox() {
  const [text, setText] = useState('');
  return <input value={text} onChange={e => setText(e.target.value)} />;
}
function App() {
  return <><SearchBox /><ExpensiveTree /></>;
}
```

> 🔍 **How to find them:** React DevTools → Profiler → "Highlight updates when components render" and "Why did this render?".

---

## 5. `React.memo`, `useMemo`, `useCallback` (quick recap)

| Tool | Memoizes | Use when |
|---|---|---|
| `React.memo(Comp)` | a **component** (skips render if props are shallow-equal) | child is expensive and re-renders with the same props |
| `useMemo(() => value, deps)` | a **value** | expensive calculation, or keeping an object reference stable |
| `useCallback(fn, deps)` | a **function** reference | passing a callback to a `memo` child or an effect dependency |

```js
useCallback(fn, deps)  ===  useMemo(() => fn, deps)
```

> ⚠️ `useCallback` alone does nothing useful. It only helps if the receiver **cares** about the reference (a `memo` child or a dependency array).
>
> 💡 **React 19 + React Compiler** can add this memoization automatically. You'll still be asked about it in interviews.

---

## 6. Optimising a large React application 🚀

Answer in **layers**. That shows seniority.

| Layer | Techniques |
|---|---|
| **Bundle (load time)** | code splitting per route (`lazy` + `Suspense`), tree shaking, analyse the bundle (`vite-bundle-visualizer` / `webpack-bundle-analyzer`), replace heavy libraries (moment → dayjs), dynamic `import()` for rarely-used features |
| **Rendering** | avoid unnecessary re-renders (section 4), `memo`/`useMemo`/`useCallback` where measured, stable keys |
| **Big lists** | **virtualization** (section 7), pagination, infinite scroll |
| **State** | keep state local, split contexts, use selectors (Redux `useSelector` picks small slices) |
| **Data** | cache server data (**TanStack Query / RTK Query**), dedupe requests, prefetch, debounce search |
| **Responsiveness** | `useTransition` / `useDeferredValue` for heavy updates, web workers for CPU work |
| **Assets** | lazy-load images (`loading="lazy"`), WebP/AVIF, CDN, compress (gzip/brotli) |
| **Measure** | React Profiler, Lighthouse, Core Web Vitals (LCP, INP, CLS) |

> 🗣️ **Interview answer:** "First I measure with the Profiler and Lighthouse instead of guessing. Then I work in layers: smaller bundles with route-level code splitting, fewer re-renders by keeping state local and memoizing where it's proven, virtualization for long lists, and a data-caching layer like React Query so we don't refetch the same data."

---

## 7. A table with 50,000 records 📊

Rendering 50,000 rows = 50,000+ DOM nodes → slow first render, laggy scroll, high memory.

### Options (combine them)

| Option | Idea |
|---|---|
| **Server-side pagination** ⭐ | the API returns 50 rows per page (`?page=2&limit=50`). Best when users don't need everything at once |
| **Virtualization** ⭐ | render only the ~30 rows that are **visible**, plus a small buffer |
| **Infinite scroll** | load more rows as the user scrolls (often + virtualization) |
| **Server-side filter/sort/search** | don't ship 50k rows to sort them in the browser |
| **Memoized rows** | `React.memo(Row)` so one row changing doesn't re-render all of them |
| **Debounced filtering** | `useDeferredValue` or debounce the search input |
| **Web worker** | heavy sorting/aggregation off the main thread |

### How virtualization works

```
  total height = 50,000 × 40px (a tall empty spacer keeps the scrollbar right)
 ┌──────────────────────┐
 │ (not rendered)        │
 ├──────────────────────┤ ← scrollTop
 │ row 1200  rendered    │
 │ row 1201  rendered    │   only ~30 real DOM rows,
 │ ...                   │   absolutely positioned
 │ row 1230  rendered    │
 ├──────────────────────┤
 │ (not rendered)        │
 └──────────────────────┘
```

```jsx
import { FixedSizeList } from 'react-window';

<FixedSizeList height={600} itemCount={rows.length} itemSize={40} width="100%">
  {({ index, style }) => <div style={style}>{rows[index].name}</div>}
</FixedSizeList>
```

Libraries: `react-window`, `react-virtuoso`, `@tanstack/react-virtual`, AG Grid / MUI DataGrid (built in).

> 🗣️ **Interview answer:** "I wouldn't render 50,000 rows. I'd paginate, filter and sort on the server, and if the user needs to scroll a long list, I'd virtualize it with react-window so only the visible rows exist in the DOM. Rows are memoized, and search input is debounced."

---

## 8. Authentication in React 🔐

### Where to keep the token

| Storage | XSS risk | CSRF risk | Verdict |
|---|---|---|---|
| `localStorage` | ❌ any injected script can read it | ✅ safe | simple but riskier |
| **`HttpOnly` cookie** | ✅ JS can't read it | ⚠️ needs `SameSite` / CSRF token | ⭐ recommended |
| Memory (a variable/state) | ✅ safe-ish | ✅ safe | lost on refresh → pair with a refresh cookie |

**Common production setup:** access token in **memory** (short-lived, ~15 min) + refresh token in an **HttpOnly, Secure, SameSite** cookie. On page load, call `/refresh` to get a new access token.

### Auth context + protected route

```jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/me').then(r => setUser(r.data)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({ user, setUser, loading }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
```

```jsx
// React Router v6
function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/403" replace />;
  return <Outlet />;
}

<Route element={<ProtectedRoute roles={['admin']} />}>
  <Route path="/admin" element={<AdminPage />} />
</Route>
```

### Refresh tokens automatically (axios interceptor)

```js
api.interceptors.response.use(
  res => res,
  async err => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      await api.post('/auth/refresh');   // cookie is sent automatically
      return api(original);              // retry the failed request
    }
    return Promise.reject(err);
  }
);
```

> ⚠️ **Frontend checks are for UX only.** Anyone can edit JS in the browser. The **server must check permissions on every request.**

---

## 9. Redux Toolkit, middleware & async thunks 🗃️

### Why Redux Toolkit (RTK)?

Plain Redux needed a lot of boilerplate (action types, action creators, switch statements, manual copying). RTK is the **official, recommended** way to write Redux.

```js
import { createSlice, createAsyncThunk, configureStore } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/users');
    return await res.json();          // becomes action.payload
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {
    userAdded(state, action) {
      state.list.push(action.payload); // looks like mutation; Immer makes it immutable
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending,   state => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.status = 'done'; state.list = action.payload; })
      .addCase(fetchUsers.rejected,  (state, action) => { state.status = 'failed'; state.error = action.payload; });
  },
});

export const store = configureStore({ reducer: { users: usersSlice.reducer } });
```

```jsx
const users = useSelector(state => state.users.list); // re-renders only if this slice changes
const dispatch = useDispatch();
useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);
```

### Middleware

Middleware sits **between dispatching an action and the reducer**:

```
dispatch(action) → middleware 1 → middleware 2 → reducer → new state
```

```js
const logger = store => next => action => {
  console.log('dispatching', action.type);
  const result = next(action);           // pass it on
  console.log('next state', store.getState());
  return result;
};
```

| Middleware | Purpose |
|---|---|
| **redux-thunk** (built into RTK) | lets you dispatch **functions** for async logic |
| redux-saga | complex async flows using generators |
| RTK Query | data fetching + caching built into RTK |

### Context API vs Redux Toolkit

| | Context API | Redux Toolkit |
|---|---|---|
| Purpose | **passing** values down (dependency injection) | **managing** complex global state |
| Re-renders | every consumer re-renders when the value changes | `useSelector` re-renders only when the selected slice changes |
| DevTools | ❌ | ✅ time-travel debugging |
| Async | do it yourself | thunks / RTK Query |
| Good for | theme, locale, logged-in user | large apps, frequent updates, many features sharing state |

> 💡 **Server state** (data from APIs) is often better in **React Query / RTK Query** than in Redux or Context.

---

## 10. SSR, hydration & concurrent rendering 🌊

### CSR vs SSR vs SSG

| | Where HTML is built | First load | SEO | Example |
|---|---|---|---|---|
| **CSR** | browser (JS builds the page) | slower (blank until JS loads) | weaker | Vite React app |
| **SSR** | server, **per request** | fast first paint | ✅ | Next.js `getServerSideProps` / server components |
| **SSG** | at **build time** | fastest | ✅ | blogs, docs |
| **ISR** | SSG + re-generate in the background | fast | ✅ | Next.js `revalidate` |

### Hydration

SSR sends ready-made HTML, but it isn't interactive yet. **Hydration** = React runs in the browser, rebuilds the virtual DOM and **attaches event handlers** to the existing HTML.

```js
hydrateRoot(document.getElementById('root'), <App />);
```

> ⚠️ **Hydration mismatch:** the server HTML differs from the first client render. Common causes: `Date.now()`, `Math.random()`, `window`/`localStorage` used during render. Fix: move browser-only code into `useEffect`.

### Concurrent rendering (React 18+)

| Feature | What it does |
|---|---|
| **Automatic batching** | many `setState` calls → one render, even inside promises/timeouts |
| `useTransition` | marks an update as **non-urgent**; typing stays smooth while a big list updates |
| `useDeferredValue` | gives you a "lagging" copy of a value for expensive rendering |
| Suspense for data / streaming SSR | send HTML in chunks; show fallbacks while parts load |

```jsx
const [isPending, startTransition] = useTransition();
function onChange(e) {
  setText(e.target.value);                         // urgent
  startTransition(() => setFiltered(filter(e.target.value))); // can wait
}
```

---

## 11. Portals, forwardRef, lazy loading (quick reference)

```jsx
// Portal: render outside the parent DOM node (modals, tooltips); events still bubble through React tree
createPortal(<Modal />, document.getElementById('modal-root'));

// forwardRef: let a parent get a ref to a DOM node inside your component
const Input = forwardRef((props, ref) => <input ref={ref} {...props} />);
// React 19: `ref` is a normal prop, forwardRef is no longer needed

// Lazy loading a route
const Admin = lazy(() => import('./Admin'));
<Suspense fallback={<Spinner />}><Admin /></Suspense>
```

| Concept | One-liner |
|---|---|
| Error boundary | class component with `getDerivedStateFromError` / `componentDidCatch`; catches **render** errors, **not** event handlers or async code |
| Fragment | `<>...</>` groups children without an extra DOM node |
| Lifecycle (class) | mount: `constructor → render → componentDidMount`; update: `render → componentDidUpdate`; unmount: `componentWillUnmount` |

---

## ✅ Key takeaways

- Re-render = function runs again; **commit** = DOM actually changes.
- Fiber splits rendering into interruptible units → enables concurrent features.
- `useLayoutEffect` only for measuring the DOM before paint; otherwise `useEffect`.
- Fix re-renders by **moving state down** first, memoizing second.
- 50k rows → **paginate on the server + virtualize** on the client.
- Tokens → HttpOnly cookies; protected routes are UX, the **server** enforces access.
- Context passes values; Redux Toolkit manages complex, frequently-changing state.
