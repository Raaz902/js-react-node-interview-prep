/**
 * DSA warm-ups that keep showing up in JS interviews.
 * Rule: write them WITHOUT shortcuts like .sort(), new Set() for dedupe, or .reverse(),
 * unless the comment says it's allowed. Interviewers want to see the logic.
 *
 * Run:  npm test -- 27
 */

/**
 * 1. secondLargest(arr)
 * Return the second largest DISTINCT number, or null if there isn't one. One pass, no sort.
 *   secondLargest([10, 5, 8, 20])  // 10
 *   secondLargest([5, 5, 5])       // null
 *   secondLargest([7])             // null
 *   secondLargest([-1, -5, -3])    // -3
 */
function secondLargest(arr) {
  throw new Error('Not implemented');
}

/**
 * 2. removeDuplicates(arr)
 * Return a new array without duplicates, keeping the FIRST occurrence order. Don't use Set.
 *   removeDuplicates([1, 2, 2, 3, 1])     // [1, 2, 3]
 *   removeDuplicates(['a', 'b', 'a'])     // ['a', 'b']
 */
function removeDuplicates(arr) {
  throw new Error('Not implemented');
}

/**
 * 3. charFrequency(str)
 * Count each character (case-sensitive, spaces included).
 *   charFrequency('hello')  // { h: 1, e: 1, l: 2, o: 1 }
 */
function charFrequency(str) {
  throw new Error('Not implemented');
}

/**
 * 4. firstNonRepeatingChar(str)
 * The first character that appears exactly once, or null.
 *   firstNonRepeatingChar('swiss')   // 'w'
 *   firstNonRepeatingChar('aabb')    // null
 */
function firstNonRepeatingChar(str) {
  throw new Error('Not implemented');
}

/**
 * 5. twoSum(nums, target)
 * Return the indexes [i, j] (i < j) of two numbers that add up to target, or null. Aim for O(n).
 *   twoSum([2, 7, 11, 15], 9)  // [0, 1]
 *   twoSum([3, 2, 4], 6)       // [1, 2]
 *   twoSum([1, 2], 10)         // null
 */
function twoSum(nums, target) {
  throw new Error('Not implemented');
}

/**
 * 6. isAnagram(a, b)
 * Same letters, same counts. Ignore case and spaces.
 *   isAnagram('listen', 'silent')              // true
 *   isAnagram('Dormitory', 'dirty room')       // true
 *   isAnagram('abc', 'abd')                    // false
 */
function isAnagram(a, b) {
  throw new Error('Not implemented');
}

/**
 * 7. isPalindrome(str)
 * Ignore case and anything that isn't a letter or digit. Use two pointers, not .reverse().
 *   isPalindrome('A man, a plan, a canal: Panama')  // true
 *   isPalindrome('race a car')                      // false
 */
function isPalindrome(str) {
  throw new Error('Not implemented');
}

/**
 * 8. reverseWords(str)
 * Reverse the ORDER of words; collapse extra spaces. Don't use .reverse().
 *   reverseWords('  hello   world from js ')  // 'js from world hello'
 */
function reverseWords(str) {
  throw new Error('Not implemented');
}

/**
 * 9. maxSubarraySum(nums)
 * Largest sum of a contiguous sub-array (Kadane's algorithm). Assume nums is not empty.
 *   maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])  // 6   ([4, -1, 2, 1])
 *   maxSubarraySum([-3, -1, -2])                     // -1
 */
function maxSubarraySum(nums) {
  throw new Error('Not implemented');
}

/**
 * 10. longestUniqueSubstring(str)
 * Length of the longest substring without repeating characters (sliding window).
 *   longestUniqueSubstring('abcabcbb')  // 3  ('abc')
 *   longestUniqueSubstring('bbbbb')     // 1
 *   longestUniqueSubstring('pwwkew')    // 3  ('wke')
 */
function longestUniqueSubstring(str) {
  throw new Error('Not implemented');
}

/**
 * 11. isValidParentheses(str)
 * Every ( [ { must be closed in the right order. Use a stack.
 *   isValidParentheses('({[]})')  // true
 *   isValidParentheses('([)]')    // false
 *   isValidParentheses('((')      // false
 */
function isValidParentheses(str) {
  throw new Error('Not implemented');
}

/**
 * 12. binarySearch(sortedArr, target)
 * Index of target in a sorted array, or -1. O(log n).
 *   binarySearch([1, 3, 5, 7, 9], 7)  // 3
 *   binarySearch([1, 3, 5], 4)        // -1
 */
function binarySearch(sortedArr, target) {
  throw new Error('Not implemented');
}

/**
 * 13. mergeSort(arr)
 * Return a NEW sorted array (ascending numbers). Don't use .sort(). Don't change the input.
 *   mergeSort([5, 2, 9, 1, 5, 6])  // [1, 2, 5, 5, 6, 9]
 */
function mergeSort(arr) {
  throw new Error('Not implemented');
}

/**
 * 14. Stack: push(x), pop() → item or undefined, peek(), isEmpty(), size (getter)
 */
class Stack {
  push(x) {
    throw new Error('Not implemented');
  }
  pop() {
    throw new Error('Not implemented');
  }
  peek() {
    throw new Error('Not implemented');
  }
  isEmpty() {
    throw new Error('Not implemented');
  }
  get size() {
    throw new Error('Not implemented');
  }
}

/**
 * 15. Queue with O(1) dequeue (don't use arr.shift(), it's O(n)).
 *   enqueue(x), dequeue() → item or undefined, peek(), isEmpty(), size (getter)
 */
class Queue {
  enqueue(x) {
    throw new Error('Not implemented');
  }
  dequeue() {
    throw new Error('Not implemented');
  }
  peek() {
    throw new Error('Not implemented');
  }
  isEmpty() {
    throw new Error('Not implemented');
  }
  get size() {
    throw new Error('Not implemented');
  }
}

module.exports = {
  secondLargest, removeDuplicates, charFrequency, firstNonRepeatingChar, twoSum,
  isAnagram, isPalindrome, reverseWords, maxSubarraySum, longestUniqueSubstring,
  isValidParentheses, binarySearch, mergeSort, Stack, Queue,
};
