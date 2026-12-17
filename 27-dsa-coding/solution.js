// Reference solutions. Try exercise.js first!

// O(n) time, O(1) space: track the top two while scanning once
function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of arr) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n < first && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}

// O(n): an object/Map remembers what we've seen
function removeDuplicates(arr) {
  const seen = new Map();
  const result = [];
  for (const item of arr) {
    if (!seen.has(item)) {
      seen.set(item, true);
      result.push(item);
    }
  }
  return result;
}

// O(n): the frequency-map pattern
function charFrequency(str) {
  const freq = {};
  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;
  return freq;
}

// O(n): count first, then scan again in order
function firstNonRepeatingChar(str) {
  const freq = charFrequency(str);
  for (const ch of str) if (freq[ch] === 1) return ch;
  return null;
}

// O(n): store each number's index; look up the complement
function twoSum(nums, target) {
  const indexOf = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (indexOf.has(need)) return [indexOf.get(need), i];
    indexOf.set(nums[i], i);
  }
  return null;
}

// O(n): count up for a, count down for b, every count must end at 0
function isAnagram(a, b) {
  const clean = (s) => s.toLowerCase().replace(/\s/g, '');
  a = clean(a);
  b = clean(b);
  if (a.length !== b.length) return false;
  const count = {};
  for (const ch of a) count[ch] = (count[ch] || 0) + 1;
  for (const ch of b) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}

// O(n), O(1) extra: two pointers moving inward, skipping non-alphanumerics
function isPalindrome(str) {
  const ok = (c) => /[a-z0-9]/i.test(c);
  let l = 0;
  let r = str.length - 1;
  while (l < r) {
    if (!ok(str[l])) { l++; continue; }
    if (!ok(str[r])) { r--; continue; }
    if (str[l].toLowerCase() !== str[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}

// O(n)
function reverseWords(str) {
  const words = str.split(' ').filter(Boolean);
  const out = [];
  for (let i = words.length - 1; i >= 0; i--) out.push(words[i]);
  return out.join(' ');
}

// Kadane, O(n): either extend the current run or start fresh at this number
function maxSubarraySum(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

// Sliding window, O(n): move `start` past the previous copy of a repeated char
function longestUniqueSubstring(str) {
  const lastSeen = new Map();
  let start = 0;
  let best = 0;
  for (let end = 0; end < str.length; end++) {
    const ch = str[end];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= start) start = lastSeen.get(ch) + 1;
    lastSeen.set(ch, end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}

// Stack, O(n)
function isValidParentheses(str) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of str) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

// O(log n): halve the search space each step
function binarySearch(sortedArr, target) {
  let lo = 0;
  let hi = sortedArr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// O(n log n), stable: split in half, sort each half, merge
function mergeSort(arr) {
  if (arr.length <= 1) return arr.slice();
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    merged.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  while (i < left.length) merged.push(left[i++]);
  while (j < right.length) merged.push(right[j++]);
  return merged;
}

class Stack {
  #items = [];
  push(x) { this.#items.push(x); }
  pop() { return this.#items.pop(); }
  peek() { return this.#items[this.#items.length - 1]; }
  isEmpty() { return this.#items.length === 0; }
  get size() { return this.#items.length; }
}

// O(1) dequeue: move a head index instead of shifting the array
class Queue {
  #items = {};
  #head = 0;
  #tail = 0;
  enqueue(x) { this.#items[this.#tail++] = x; }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const x = this.#items[this.#head];
    delete this.#items[this.#head++];
    return x;
  }
  peek() { return this.isEmpty() ? undefined : this.#items[this.#head]; }
  isEmpty() { return this.#tail === this.#head; }
  get size() { return this.#tail - this.#head; }
}

module.exports = {
  secondLargest, removeDuplicates, charFrequency, firstNonRepeatingChar, twoSum,
  isAnagram, isPalindrome, reverseWords, maxSubarraySum, longestUniqueSubstring,
  isValidParentheses, binarySearch, mergeSort, Stack, Queue,
};
