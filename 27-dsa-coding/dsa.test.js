const test = require('node:test');
const assert = require('node:assert/strict');
const m = require(process.env.SOLUTION ? './solution' : './exercise');

test('secondLargest', () => {
  assert.equal(m.secondLargest([10, 5, 8, 20]), 10);
  assert.equal(m.secondLargest([20, 20, 10]), 10);
  assert.equal(m.secondLargest([5, 5, 5]), null);
  assert.equal(m.secondLargest([7]), null);
  assert.equal(m.secondLargest([]), null);
  assert.equal(m.secondLargest([-1, -5, -3]), -3);
});

test('removeDuplicates keeps first-occurrence order', () => {
  assert.deepEqual(m.removeDuplicates([1, 2, 2, 3, 1]), [1, 2, 3]);
  assert.deepEqual(m.removeDuplicates(['a', 'b', 'a']), ['a', 'b']);
  assert.deepEqual(m.removeDuplicates([1, '1']), [1, '1']);
  assert.deepEqual(m.removeDuplicates([]), []);
});

test('charFrequency', () => {
  assert.deepEqual(m.charFrequency('hello'), { h: 1, e: 1, l: 2, o: 1 });
  assert.deepEqual(m.charFrequency('a a'), { a: 2, ' ': 1 });
  assert.deepEqual(m.charFrequency(''), {});
});

test('firstNonRepeatingChar', () => {
  assert.equal(m.firstNonRepeatingChar('swiss'), 'w');
  assert.equal(m.firstNonRepeatingChar('aabb'), null);
  assert.equal(m.firstNonRepeatingChar('z'), 'z');
});

test('twoSum', () => {
  assert.deepEqual(m.twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(m.twoSum([3, 2, 4], 6), [1, 2]);
  assert.deepEqual(m.twoSum([3, 3], 6), [0, 1]);
  assert.equal(m.twoSum([1, 2], 10), null);
});

test('isAnagram', () => {
  assert.equal(m.isAnagram('listen', 'silent'), true);
  assert.equal(m.isAnagram('Dormitory', 'dirty room'), true);
  assert.equal(m.isAnagram('abc', 'abd'), false);
  assert.equal(m.isAnagram('aab', 'abb'), false);
});

test('isPalindrome', () => {
  assert.equal(m.isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(m.isPalindrome('race a car'), false);
  assert.equal(m.isPalindrome(''), true);
  assert.equal(m.isPalindrome('Madam'), true);
});

test('reverseWords', () => {
  assert.equal(m.reverseWords('  hello   world from js '), 'js from world hello');
  assert.equal(m.reverseWords('one'), 'one');
});

test('maxSubarraySum (Kadane)', () => {
  assert.equal(m.maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.equal(m.maxSubarraySum([-3, -1, -2]), -1);
  assert.equal(m.maxSubarraySum([5]), 5);
});

test('longestUniqueSubstring (sliding window)', () => {
  assert.equal(m.longestUniqueSubstring('abcabcbb'), 3);
  assert.equal(m.longestUniqueSubstring('bbbbb'), 1);
  assert.equal(m.longestUniqueSubstring('pwwkew'), 3);
  assert.equal(m.longestUniqueSubstring('abba'), 2);
  assert.equal(m.longestUniqueSubstring(''), 0);
});

test('isValidParentheses', () => {
  assert.equal(m.isValidParentheses('({[]})'), true);
  assert.equal(m.isValidParentheses('()[]{}'), true);
  assert.equal(m.isValidParentheses('([)]'), false);
  assert.equal(m.isValidParentheses('(('), false);
  assert.equal(m.isValidParentheses(')('), false);
});

test('binarySearch', () => {
  assert.equal(m.binarySearch([1, 3, 5, 7, 9], 7), 3);
  assert.equal(m.binarySearch([1, 3, 5, 7, 9], 1), 0);
  assert.equal(m.binarySearch([1, 3, 5, 7, 9], 9), 4);
  assert.equal(m.binarySearch([1, 3, 5], 4), -1);
  assert.equal(m.binarySearch([], 1), -1);
});

test('mergeSort returns a new sorted array without calling .sort()', () => {
  const realSort = Array.prototype.sort;
  let sortCalls = 0;
  Array.prototype.sort = function (...args) {
    sortCalls++;
    return realSort.apply(this, args);
  };
  try {
    const input = [5, 2, 9, 1, 5, 6];
    assert.deepEqual(m.mergeSort(input), [1, 2, 5, 5, 6, 9]);
    assert.deepEqual(input, [5, 2, 9, 1, 5, 6], 'input must not change');
    assert.deepEqual(m.mergeSort([10, -1, 100, 2]), [-1, 2, 10, 100]);
    assert.deepEqual(m.mergeSort([]), []);
  } finally {
    Array.prototype.sort = realSort;
  }
  assert.equal(sortCalls, 0, 'do not use Array.prototype.sort');
});

test('Stack', () => {
  const s = new m.Stack();
  assert.equal(s.isEmpty(), true);
  s.push(1); s.push(2); s.push(3);
  assert.equal(s.size, 3);
  assert.equal(s.peek(), 3);
  assert.equal(s.pop(), 3);
  assert.equal(s.pop(), 2);
  assert.equal(s.size, 1);
  s.pop();
  assert.equal(s.pop(), undefined);
  assert.equal(s.isEmpty(), true);
});

test('Queue (FIFO)', () => {
  const q = new m.Queue();
  assert.equal(q.dequeue(), undefined);
  q.enqueue('a'); q.enqueue('b'); q.enqueue('c');
  assert.equal(q.size, 3);
  assert.equal(q.peek(), 'a');
  assert.equal(q.dequeue(), 'a');
  assert.equal(q.dequeue(), 'b');
  q.enqueue('d');
  assert.equal(q.size, 2);
  assert.equal(q.dequeue(), 'c');
  assert.equal(q.dequeue(), 'd');
  assert.equal(q.isEmpty(), true);
});
