
// https://leetcode.com/problems/contains-duplicate/

// Brute force solution
var containsDuplicate = function(nums) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j]) return true;
        }
    }
    return false;
};

// Optimal solution
var containsDuplicate = function(nums) {
    const numsSet = new Set(nums);
    return nums.length !== numsSet.size;
};