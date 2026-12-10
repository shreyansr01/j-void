/**
 * Java Boilerplate Generator
 * Generates Allman-style Java method signatures based on problem titles
 */

// Problem-specific signature mappings (matched to roadmapData.js)
const signatureMap = {
  // 1. Hashmaps / Hashsets
  "Two Sum": {
    returnType: "int[]",
    methodName: "twoSum",
    params: "int[] nums, int target",
  },
  "Group Anagrams": {
    returnType: "List<List<String>>",
    methodName: "groupAnagrams",
    params: "String[] strs",
  },
  "Top K Frequent Elements": {
    returnType: "int[]",
    methodName: "topKFrequent",
    params: "int[] nums, int k",
  },
  "Longest Consecutive Sequence": {
    returnType: "int",
    methodName: "longestConsecutive",
    params: "int[] nums",
  },
  "LRU Cache": {
    isClass: true,
    methodName: "LRUCache",
  },

  // 2. Two Pointers
  "Valid Palindrome": {
    returnType: "boolean",
    methodName: "isPalindrome",
    params: "String s",
  },
  "Reverse Linked List": {
    returnType: "ListNode",
    methodName: "reverseList",
    params: "ListNode head",
    needsListNode: true,
  },
  "Linked List Cycle": {
    returnType: "boolean",
    methodName: "hasCycle",
    params: "ListNode head",
    needsListNode: true,
  },
  "3Sum": {
    returnType: "List<List<Integer>>",
    methodName: "threeSum",
    params: "int[] nums",
  },
  "Container With Most Water": {
    returnType: "int",
    methodName: "maxArea",
    params: "int[] height",
  },
  "Merge Intervals": {
    returnType: "int[][]",
    methodName: "merge",
    params: "int[][] intervals",
  },

  // 3. Sliding Window
  "Best Time to Buy and Sell Stock": {
    returnType: "int",
    methodName: "maxProfit",
    params: "int[] prices",
  },
  "Longest Substring Without Repeating Characters": {
    returnType: "int",
    methodName: "lengthOfLongestSubstring",
    params: "String s",
  },
  "Minimum Window Substring": {
    returnType: "String",
    methodName: "minWindow",
    params: "String s, String t",
  },

  // 4. Modified Binary Search
  "Binary Search": {
    returnType: "int",
    methodName: "search",
    params: "int[] nums, int target",
  },
  "Search in Rotated Sorted Array": {
    returnType: "int",
    methodName: "search",
    params: "int[] nums, int target",
  },

  // 5. Stack & Prefix Sum
  "Valid Parentheses": {
    returnType: "boolean",
    methodName: "isValid",
    params: "String s",
  },
  "Daily Temperatures": {
    returnType: "int[]",
    methodName: "dailyTemperatures",
    params: "int[] temperatures",
  },
  "Product of Array Except Self": {
    returnType: "int[]",
    methodName: "productExceptSelf",
    params: "int[] nums",
  },
  "Maximum Subarray": {
    returnType: "int",
    methodName: "maxSubArray",
    params: "int[] nums",
  },

  // 6. Heap / Priority Queue
  "Kth Largest Element in an Array": {
    returnType: "int",
    methodName: "findKthLargest",
    params: "int[] nums, int k",
  },
  "Task Scheduler": {
    returnType: "int",
    methodName: "leastInterval",
    params: "char[] tasks, int n",
  },
  "Merge k Sorted Lists": {
    returnType: "ListNode",
    methodName: "mergeKLists",
    params: "ListNode[] lists",
    needsListNode: true,
  },

  // 7. BFS / DFS
  "Binary Tree Level Order Traversal": {
    returnType: "List<List<Integer>>",
    methodName: "levelOrder",
    params: "TreeNode root",
    needsTreeNode: true,
  },
  "Validate Binary Search Tree": {
    returnType: "boolean",
    methodName: "isValidBST",
    params: "TreeNode root",
    needsTreeNode: true,
  },
  "Lowest Common Ancestor of a Binary Tree": {
    returnType: "TreeNode",
    methodName: "lowestCommonAncestor",
    params: "TreeNode root, TreeNode p, TreeNode q",
    needsTreeNode: true,
  },
  "Number of Islands": {
    returnType: "int",
    methodName: "numIslands",
    params: "char[][] grid",
  },
  "Course Schedule": {
    returnType: "boolean",
    methodName: "canFinish",
    params: "int numCourses, int[][] prerequisites",
  },
  "Network Delay Time": {
    returnType: "int",
    methodName: "networkDelayTime",
    params: "int[][] times, int n, int k",
  },
  "Combination Sum": {
    returnType: "List<List<Integer>>",
    methodName: "combinationSum",
    params: "int[] candidates, int target",
  },
  "Word Search": {
    returnType: "boolean",
    methodName: "exist",
    params: "char[][] board, String word",
  },

  // 8. Memoization
  "Climbing Stairs": {
    returnType: "int",
    methodName: "climbStairs",
    params: "int n",
  },
  "House Robber": {
    returnType: "int",
    methodName: "rob",
    params: "int[] nums",
  },
  "Coin Change": {
    returnType: "int",
    methodName: "coinChange",
    params: "int[] coins, int amount",
  },
  "Longest Increasing Subsequence": {
    returnType: "int",
    methodName: "lengthOfLIS",
    params: "int[] nums",
  },
  "Unique Paths": {
    returnType: "int",
    methodName: "uniquePaths",
    params: "int m, int n",
  },
  "Longest Common Subsequence": {
    returnType: "int",
    methodName: "longestCommonSubsequence",
    params: "String text1, String text2",
  },
};

// Helper class definitions
const listNodeClass = `/**
 * Definition for singly-linked list.
 * class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */

`;

const treeNodeClass = `/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

`;

const classBoilerplates = {
  "LRU Cache": `class LRUCache \n{\n    public LRUCache(int capacity) \n    {\n        \n    }\n    \n    public int get(int key) \n    {\n        \n    }\n    \n    public void put(int key, int value) \n    {\n        \n    }\n}\n`,
};

/**
 * Generates Java boilerplate code in Allman brace style for a given problem
 * @param {string} title - The problem title
 * @returns {string} - Java code with Allman braces
 */
export const generateBoilerplate = (title) => {
  const signature = signatureMap[title];

  if (!signature) {
    // Fallback for unknown problems
    const methodName = title
      .toLowerCase()
      .replace(/[^a-z0-9]/g, " ")
      .trim()
      .split(/\s+/)
      .map((word, i) =>
        i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
      )
      .join("");

    return `class Solution \n{\n    public void ${methodName}() \n    {\n        \n    }\n}\n`;
  }

  let prefix = "";
  if (signature.needsListNode) prefix += listNodeClass;
  if (signature.needsTreeNode) prefix += treeNodeClass;

  if (signature.isClass) {
    return (
      prefix +
      (classBoilerplates[title] ??
        `class ${signature.methodName} \n{\n    public ${signature.methodName}() \n    {\n        \n    }\n}\n`)
    );
  }

  return (
    prefix +
    `class Solution \n{\n    public ${signature.returnType} ${signature.methodName}(${signature.params}) \n    {\n        \n    }\n}\n`
  );
};

export default generateBoilerplate;
