# DSA Coding in JavaScript

> **In one line:** most interview coding questions are solved with a handful of **patterns**. Recognise the pattern, state the **Big-O**, then code it cleanly.

Practise here: `exercise.js` → `npm test -- 27` → `solution.js`.

---

## 1. Big-O in 60 seconds ⏱️

| Big-O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| O(1) | constant | `map.get(k)`, `arr[i]`, `push`/`pop` | instant |
| O(log n) | logarithmic | binary search | ~20 steps |
| O(n) | linear | one loop | 1M steps |
| O(n log n) | | merge sort, `.sort()` | ~20M |
| O(n²) | quadratic | nested loops | 10¹² ❌ too slow |

**JS costs to know:** `arr.shift()`/`unshift()` = **O(n)** (re-indexes everything). `arr.includes()`/`indexOf()` = O(n). `Map`/`Set`/object lookup = **O(1)** average. `.sort()` = O(n log n). String `+=` in a loop is fine in modern engines.

---

## 2. The patterns 🧩

| Pattern | Spot it when… | Problems here |
|---|---|---|
| **Frequency map** (object/Map) | counting, duplicates, "appears once", anagrams | `charFrequency`, `firstNonRepeatingChar`, `isAnagram`, `removeDuplicates` |
| **Hash lookup** "have I seen the complement?" | pair sums, "exists before?" | `twoSum` |
| **Two pointers** | sorted arrays, palindromes, reversing | `isPalindrome` |
| **Sliding window** | "longest/shortest substring/subarray with…" | `longestUniqueSubstring` |
| **Running best** (one pass) | max/min/second max, Kadane | `secondLargest`, `maxSubarraySum` |
| **Stack** | matching brackets, undo, "previous greater" | `isValidParentheses` |
| **Binary search** | **sorted** input, "find in O(log n)" | `binarySearch` |
| **Divide & conquer** | split in half, solve, combine | `mergeSort` |

---

## 3. Walkthroughs 🚶

### Second largest (one pass, O(n))

```
[10, 5, 8, 20]
n=10 → first=10, second=-∞
n=5  → second=5
n=8  → second=8
n=20 → second=10 (old first), first=20   → answer 10
```

Watch out for **duplicates of the max** (`[20, 20, 10]` → 10, not 20) and arrays with no answer → `null`.

### Two Sum (O(n) with a Map)

```js
// for each number, ask: "have I already seen target - n?"
[2, 7, 11, 15], target 9
i=0: need 7, not seen → store {2: 0}
i=1: need 2, seen at 0 → [0, 1] ✅
```

Brute force with two loops is O(n²). Mention it first, then improve. Interviewers love that progression.

### Sliding window: longest substring without repeats

```
"abcabcbb"
 [abc]       → 3
  a[bca]     → 'a' repeated: move start past the old 'a'
   ...
```

Keep `lastSeen` positions; when a char repeats **inside** the window, jump `start` to `lastSeen + 1`.

### Kadane: max subarray sum

At each number: **extend** the current run or **start fresh** here, whichever is bigger. Track the best seen.

### Valid parentheses (stack)

Push openers. On a closer, pop and check it matches. At the end the stack must be **empty**.

### Binary search

```js
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (arr[mid] === target) return mid;
  arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
}
```

Common bugs: `lo < hi` instead of `<=`, forgetting `+ 1` / `- 1` (infinite loop).

---

## 4. Sorting cheat sheet 📊

| Algorithm | Best | Average | Worst | Space | Stable | Note |
|---|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | ✅ | teaching only |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | ✅ | great for nearly-sorted / small |
| **Merge** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ | predictable |
| **Quick** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ | fastest in practice |
| JS `.sort()` | | O(n log n) | | | ✅ (TimSort in V8) | **sorts as strings by default!** |

```js
[10, 9, 1].sort();               // [1, 10, 9] ❌
[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10] ✅
```

---

## 5. Stack vs queue 📚

| | Stack (LIFO) | Queue (FIFO) |
|---|---|---|
| Order | last in, first out | first in, first out |
| JS | `push` / `pop`: both O(1) ✅ | `push` / `shift` → shift is **O(n)** ❌ → use a head index or linked list |
| Uses | call stack, undo, brackets, DFS | task queues, BFS, rate limiting, print jobs |

---

## 6. Other classics to know (already in this workspace)

| Problem | Where |
|---|---|
| Flatten a nested array | `04-array-methods` |
| Custom `map` / `filter` / `reduce` | `04-array-methods` |
| Debounce / throttle | `05-functional` |
| Custom `Promise.all` / `race` / `allSettled` / `any` | `06-promises-event-loop` |
| **Limit concurrent API calls** (`runWithLimit`) | `06-promises-event-loop` |
| Deep clone | `07-objects` |
| **LRU cache** | `08-patterns` |
| Group by property, chunk, currying `sum(1)(2)()` | `15-coding-challenges` |

---

## 7. How to talk while coding 🗣️

1. **Repeat the problem** and ask about edge cases (empty input? duplicates? negatives? case-sensitive?).
2. Say the **brute force** and its Big-O.
3. Say the **better idea** ("a Map gives O(1) lookups, so this becomes O(n)").
4. Code it, naming things clearly.
5. **Dry-run** one example out loud.
6. State the final **time and space** complexity.

---

## ✅ Key takeaways

- Counting / duplicates → **frequency map**. Pairs → **hash lookup**. Substrings → **sliding window**.
- Sorted input → **binary search** or **two pointers**.
- Avoid `shift()` in hot loops; `.sort()` needs a comparator for numbers.
- Always state Big-O for time **and** space.
