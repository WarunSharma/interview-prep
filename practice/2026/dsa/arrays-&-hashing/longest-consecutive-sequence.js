
// https://leetcode.com/problems/longest-consecutive-sequence/

// Brute force solution
// Time complexity: O(n log n) due to sorting, Space complexity: O(1)
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;
    nums.sort((a, b) => a - b);
    let maxCount = 1;
    let count = 1;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] === nums[i - 1]) continue;
        if (nums[i] === nums[i - 1] + 1) {
            count++;
        } else {
            maxCount = Math.max(maxCount, count);
            count = 1;
        }
    }
    return Math.max(maxCount, count);
};

// Optimal solution
// Time complexity: O(n), Space complexity: O(n) due to set
/* 
The idea is to use a set to store the numbers and then iterate through the set. For each number, 
we check if it is the start of a sequence (i.e., num - 1 is not in the set). If it is, we count how 
long the sequence is by checking for consecutive numbers (num + 1, num + 2, etc.) in the set. We keep 
track of the maximum length of any sequence found. 
*/
var longestConsecutive = function(nums) {
    const set = new Set(nums);
    let maxCount = 0;
    for (const num of set) {
        if (!set.has(num - 1)) {
            let currentNum = num;
            let count = 1;
            while (set.has(currentNum + 1)) {
                currentNum++;
                count++;
            }
            maxCount = Math.max(maxCount, count);
        }
    }
    return maxCount;
};