# TypeScript

> **In one line:** TypeScript is **JavaScript + types checked at compile time**. The types disappear when it compiles to JS, so they catch bugs **before** the code runs.

---

## 1. TypeScript vs JavaScript 🆚

| | JavaScript | TypeScript |
|---|---|---|
| Types | dynamic, checked at **runtime** | static, checked at **compile time** |
| Errors found | when the code runs (often by users) | in the editor / build |
| Runs in | browser, Node directly | compiled to JS first (`tsc`, Vite, esbuild) |
| Tooling | basic autocomplete | great autocomplete, safe refactoring |

```ts
function total(price: number, qty: number): number {
  return price * qty;
}
total('10', 2); // ❌ compile error: Argument of type 'string' is not assignable to 'number'
```

> ⚠️ **Types don't exist at runtime.** Data from an API, `JSON.parse` or `req.body` is NOT checked automatically. Validate it (zod) at the boundaries.

---

## 2. Basic types & inference 🧩

```ts
let name: string = 'Raaz';
let age = 30;                // inferred as number: no annotation needed
let tags: string[] = ['js'];
let pair: [string, number] = ['a', 1];   // tuple
let id: string | number;                 // union
let anything: any;                       // turns checking OFF
let maybe: string | undefined;

function log(msg: string): void {}
function fail(msg: string): never { throw new Error(msg); }
```

**Type inference:** TS figures out types from values. Annotate **function parameters** and **public APIs**; let TS infer the rest.

```ts
const nums = [1, 2, 3];          // number[]
const doubled = nums.map(n => n * 2); // number[]
const status = 'active';         // type is the literal 'active' (const)
let status2 = 'active';          // type is string (let can change)
```

---

## 3. `interface` vs `type` ⚖️

```ts
interface User {
  id: number;
  name: string;
  email?: string;          // optional
  readonly createdAt: Date; // can't be reassigned
}

type Role = 'admin' | 'user';                 // only `type` can do unions
type Point = { x: number; y: number };
type ApiResponse<T> = { data: T; error?: string };
```

| | `interface` | `type` |
|---|---|---|
| Object shapes | ✅ | ✅ |
| Unions, primitives, tuples | ❌ | ✅ `type Id = string \| number` |
| Extend | `interface B extends A {}` | `type B = A & { ... }` |
| **Declaration merging** | ✅ two `interface User` merge | ❌ error |
| Classes `implements` | ✅ | ✅ (object types) |

> 💡 **Rule of thumb:** `interface` for object shapes / public contracts (extendable, e.g. extending Express's `Request`), `type` for unions, tuples, and utility combinations. Both are fine; be consistent.

---

## 4. `any` vs `unknown` vs `never` 🧨

| Type | Meaning | Can you use it directly? |
|---|---|---|
| `any` | "turn off type checking" | ✅ anything goes → **unsafe**, avoid |
| `unknown` | "could be anything, **check first**" | ❌ must **narrow** before use → safe |
| `never` | "this can **never** happen" | a function that always throws, or an impossible branch |

```ts
function parse(input: unknown) {
  input.toUpperCase();              // ❌ error with unknown (would compile with any)
  if (typeof input === 'string') {
    input.toUpperCase();            // ✅ narrowed to string
  }
}

try { ... } catch (err) {           // err is `unknown` (strict mode)
  if (err instanceof Error) console.log(err.message);
}
```

### `never` for exhaustive checks

```ts
type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number };

function area(s: Shape) {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2;
    case 'square': return s.side ** 2;
    default:
      const _exhaustive: never = s;  // ❌ compile error if someone adds 'triangle' and forgets it here
      return _exhaustive;
  }
}
```

---

## 5. Union & intersection types ➕

```ts
type Id = string | number;                // UNION: one OR the other
type Admin = User & { permissions: string[] }; // INTERSECTION: both combined
```

| | Union `A \| B` | Intersection `A & B` |
|---|---|---|
| Value is | A **or** B | A **and** B at the same time |
| You can access | only members **common** to both (until you narrow) | **all** members |

---

## 6. Type narrowing 🔍

Narrowing = TS learns a more specific type from a check.

```ts
function print(x: string | number | null) {
  if (x === null) return;                   // equality
  if (typeof x === 'string') x.toUpperCase(); // typeof
  else x.toFixed(2);
}

if (err instanceof HttpError) err.status;  // instanceof
if ('email' in user) user.email;           // in

// Discriminated union (a shared literal field)
type Result = { ok: true; data: string } | { ok: false; error: string };
function handle(r: Result) {
  if (r.ok) r.data;    // TS knows it's the first shape
  else r.error;
}

// Custom type guard
function isUser(v: unknown): v is User {
  return typeof v === 'object' && v !== null && 'id' in v && 'name' in v;
}
```

---

## 7. Generics 🧬

Generics = **type parameters**: write code once, keep it type-safe for many types.

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
first([1, 2]);       // T = number → returns number | undefined
first(['a', 'b']);   // T = string

// Constraint: T must have a length
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// keyof constraint
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp({ name: 'Raaz', age: 30 }, 'name'); // string
getProp({ name: 'Raaz' }, 'foo');           // ❌ error

// Generic types
type ApiResponse<T> = { success: boolean; data: T; message?: string };
const res: ApiResponse<User[]> = await getUsers();
```

> 🧠 Why not `any`? `any` loses the type; `first<T>` **remembers** that an array of numbers gives back a number.

---

## 8. Utility types 🧰

```ts
interface User { id: number; name: string; email: string; password: string }
```

| Utility | Result | Use |
|---|---|---|
| `Partial<User>` | all fields optional | PATCH body, update functions |
| `Required<User>` | all fields required | |
| `Readonly<User>` | all fields readonly | immutable config/state |
| `Pick<User, 'id' \| 'name'>` | only those fields | public profile |
| `Omit<User, 'password'>` | everything except | **safe API response** |
| `Record<string, number>` | object with these key/value types | lookup maps |
| `ReturnType<typeof fn>` | the return type of a function | |
| `Parameters<typeof fn>` | tuple of its parameters | |
| `Awaited<Promise<User>>` | `User` | unwrap promises |
| `NonNullable<T>` | removes `null` and `undefined` | |
| `Exclude<'a'\|'b', 'a'>` | `'b'` | filter unions |

```ts
type PublicUser = Omit<User, 'password'>;
type UpdateUser = Partial<Omit<User, 'id'>>;
const scores: Record<string, number> = { math: 90, english: 85 };
```

---

## 9. Enums vs union of literals 🏷️

```ts
enum Status { Active = 'ACTIVE', Inactive = 'INACTIVE' }   // exists at runtime (generates JS)
const s: Status = Status.Active;

type Status2 = 'ACTIVE' | 'INACTIVE';                     // zero runtime cost

const STATUS = { Active: 'ACTIVE', Inactive: 'INACTIVE' } as const;
type Status3 = typeof STATUS[keyof typeof STATUS];        // 'ACTIVE' | 'INACTIVE'
```

> 💡 Many teams prefer **string-literal unions** or `as const` objects over enums: simpler, no generated code. Numeric enums are risky (`Status.X = 5` accepts any number in older TS).

---

## 10. Optional, readonly & other modifiers

```ts
interface Config {
  readonly apiUrl: string;  // can't reassign after creation
  timeout?: number;         // number | undefined
}

const arr: readonly number[] = [1, 2];
arr.push(3); // ❌

user?.address?.city;        // optional chaining (runtime)
user!.name;                 // non-null assertion: "trust me" (use rarely)
const x = value as string;  // type assertion: no runtime check!
```

---

## 11. TypeScript with React ⚛️

```tsx
type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary';
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
};

function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}

const [user, setUser] = useState<User | null>(null);   // give a type when the initial value isn't enough
const [items, setItems] = useState<Item[]>([]);
const inputRef = useRef<HTMLInputElement>(null);

function onChange(e: React.ChangeEvent<HTMLInputElement>) { setText(e.target.value); }
function onSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); }

// Generic component
function List<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode }) {
  return <ul>{items.map(render)}</ul>;
}
```

---

## 12. Typing API responses 🌐

```ts
interface Product { id: number; title: string; price: number }

async function getProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<Product[]>;  // ⚠️ just a promise to the compiler, not a check
}
```

**Safer: validate at runtime and infer the type from the schema (zod)**

```ts
import { z } from 'zod';

const ProductSchema = z.object({ id: z.number(), title: z.string(), price: z.number() });
type Product = z.infer<typeof ProductSchema>;          // one source of truth

const products = z.array(ProductSchema).parse(await res.json()); // throws if the API changed
```

---

## 13. Typing Express requests & responses 🚂

```ts
import { Request, Response, NextFunction } from 'express';

type Params = { id: string };
type Body = { name: string; email: string };
type Query = { page?: string };

app.post('/users/:id',
  (req: Request<Params, {}, Body, Query>, res: Response<ApiResponse<User>>) => {
    req.params.id;     // string
    req.body.email;    // string
    res.json({ success: true, data: user });
  });

// Add `user` to every Request (declaration merging)
declare global {
  namespace Express {
    interface Request { user?: { id: string; role: 'admin' | 'user' } }
  }
}

export function auth(req: Request, res: Response, next: NextFunction) {
  req.user = { id: '42', role: 'admin' }; // ✅ typed
  next();
}
```

---

## 14. `tsconfig.json` essentials ⚙️

```json
{
  "compilerOptions": {
    "target": "ES2022",              // JS version to output
    "module": "NodeNext",            // module system (ESNext for bundlers)
    "moduleResolution": "NodeNext",
    "strict": true,                  // ⭐ turns on all strict checks (strictNullChecks, noImplicitAny...)
    "outDir": "dist",
    "rootDir": "src",
    "esModuleInterop": true,         // nicer imports of CommonJS packages
    "skipLibCheck": true,            // faster builds
    "noUncheckedIndexedAccess": true,// arr[i] is T | undefined
    "jsx": "react-jsx",              // for React
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }    // import aliases
  },
  "include": ["src"]
}
```

> 💡 Always use `"strict": true` in new projects. `strictNullChecks` alone prevents a huge class of "cannot read property of undefined" bugs.

---

## ✅ Key takeaways

- TS checks types at **compile time** only. Validate external data at runtime (zod).
- `interface` for object contracts, `type` for unions/combos.
- Prefer `unknown` over `any`; use `never` for exhaustive checks.
- Generics keep code reusable **and** typed.
- `Partial`, `Pick`, `Omit`, `Record` are the utility types you'll use daily.
- Turn on `strict`.
