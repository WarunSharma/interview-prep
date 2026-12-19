// https://leetcode.com/problems/range-sum-query-immutable/

// Brute Force Approach
var NumArray = function(nums) {
    this.nums = nums;
};

NumArray.prototype.sumRange = function(left, right) {
    let sum = 0;
    for (let i = left; i <= right; i++) {
        sum += this.nums[i];
    }
    return sum;
};

// Optimal Approach
var NumArray = function(nums) {
    this.prefixSum = new Array(nums.length).fill(0);
    this.prefixSum[0] = nums[0];
    for (let i = 1; i < nums.length; i++) {
        this.prefixSum[i] = this.prefixSum[i - 1] + nums[i];
    }
};

NumArray.prototype.sumRange = function(left, right) {
    if (left === 0) return this.prefixSum[right];
    return this.prefixSum[right] - this.prefixSum[left - 1];
};