# Browser: Tricky Questions

### Q1. fetch and 404

```js
try {
  const res = await fetch('/api/does-not-exist'); // server returns 404
  console.log('success?', res.status);
} catch (e) {
  console.log('caught');
}
```

<details><summary>Answer</summary>

`success? 404`. `fetch` only rejects on **network** failure (offline, DNS, CORS block). HTTP errors still "succeed". Check `if (!res.ok) throw new Error(...)`.
</details>

### Q2. localStorage types

```js
localStorage.setItem('count', 5);
localStorage.setItem('user', { name: 'Ana' });
console.log(typeof localStorage.getItem('count'), localStorage.getItem('user'));
```

<details><summary>Answer</summary>

`'string' '[object Object]'`. Everything is converted to a string. Use `JSON.stringify` to save and `JSON.parse` to read.
</details>

### Q3. Script order

```html
<script defer src="a.js"></script>  <!-- big file -->
<script defer src="b.js"></script>  <!-- small file -->
<script async src="c.js"></script>
<script async src="d.js"></script>
```

<details><summary>Answer</summary>

`a.js` always runs before `b.js` (defer keeps order), after the HTML is parsed. `c.js` and `d.js` run whenever each finishes downloading, in **any** order, possibly before `a` and `b`.
</details>

### Q4. sessionStorage and new tabs

You set `sessionStorage.setItem('x', '1')`, then open the same site in a **new tab** by typing the URL. What is `sessionStorage.getItem('x')` there?

<details><summary>Answer</summary>

`null`. `sessionStorage` belongs to one tab. `localStorage` would be shared.
</details>

### Q5. What's wrong here?

```js
const name = new URLSearchParams(location.search).get('name');
document.querySelector('#welcome').innerHTML = `Welcome, ${name}!`;
```

<details><summary>Answer</summary>

**XSS.** Anyone can send a link like `?name=<img src=x onerror=alert(document.cookie)>` and run code on your page. Use `textContent`.
</details>

### Q6. Works in Postman, fails in the browser

Your React app at `localhost:5173` calls `localhost:5000/api` and gets a CORS error. The same request works in Postman. Why, and where is the fix?

<details><summary>Answer</summary>

Different port = different **origin**. The browser enforces the same-origin policy; Postman doesn't. Fix it on the **server**: send `Access-Control-Allow-Origin: http://localhost:5173` (e.g. `app.use(cors({ origin: 'http://localhost:5173' }))`), or use a dev proxy in Vite.
</details>

### Q7. Layout thrashing

Why is this slow, and how do you fix it?

```js
for (let i = 0; i < items.length; i++) {
  items[i].style.height = container.offsetHeight / 2 + 'px';
}
```

<details><summary>Answer</summary>

Each loop writes a style and then reads `offsetHeight`, which forces a fresh layout every time. Read once outside the loop: `const h = container.offsetHeight / 2;`.
</details>

### Q8. Event loop + rendering

```js
button.addEventListener('click', () => {
  box.style.background = 'red';
  const end = Date.now() + 3000;
  while (Date.now() < end) {} // busy for 3 seconds
  box.style.background = 'blue';
});
```

What does the user see?

<details><summary>Answer</summary>

The page **freezes** for 3s, and then the box is **blue**. It never shows red: the browser can't paint while JS is running on the main thread. Long tasks block rendering, so move heavy work to a Web Worker or split it up.
</details>

### Q9. Cookies vs localStorage for a JWT

Where would you store an auth token, and why?

<details><summary>Answer</summary>

Safest common answer: an **`HttpOnly; Secure; SameSite` cookie**. JS can't read it (so XSS can't steal it), and `SameSite` helps against CSRF. `localStorage` is simpler but readable by any script on the page. Mention the trade-off.
</details>

### Q10. Live vs static collections

```js
const a = document.querySelectorAll('li');
const b = document.getElementsByTagName('li');
document.querySelector('ul').append(document.createElement('li'));
console.log(a.length === b.length);
```

<details><summary>Answer</summary>

`false`. `querySelectorAll` returns a **static** NodeList (a snapshot); `getElementsByTagName` returns a **live** HTMLCollection that updates when the DOM changes. `b` has one more item.
</details>

## Explain-it questions

- What happens when you type a URL and press Enter? (DNS → TCP/TLS → HTTP request → response → parse HTML → DOM/CSSOM → render → JS runs.)
- Reflow vs repaint. How do you avoid layout thrashing?
- `async` vs `defer`.
- localStorage vs sessionStorage vs cookies.
- What is CORS, and what is a preflight request?
- XSS vs CSRF and how to prevent each.
