// https://leetcode.com/problems/continuous-subarray-sum

// Brute Force Approach
var checkSubarraySum = function(nums, k) {
    for (let i = 0; i < nums.length; i++) {
        let sum = nums[i];
        for (let j = i + 1; j < nums.length; j++) {
            sum += nums[j];
            if (sum % k === 0) return true;
        }
    }
    return false;
};

// Optimal Approach
var checkSubarraySum = function(nums, k) {
    const map = new Map();
    map.set(0, -1);
    let sum = 0;
    
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        const mod = sum % k;
        
        if (map.has(mod)) {
            if (i - map.get(mod) > 1) return true;
        } else {
            map.set(mod, i);
        }
    }
    
    return false;
};