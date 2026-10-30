
// https://leetcode.com/problems/product-of-array-except-self/

// Brute force solution
// Time complexity: O(n^2), Space complexity: O(1) (excluding the output array)
var productExceptSelf = function(nums) {
    const result = [];
    for (let i = 0; i < nums.length; i++) {
        let product = 1;
        for (let j = 0; j < nums.length; j++) {
            if (i !== j) {
                product *= nums[j];
            }
        }
        result.push(product);
    }
    return result;
}

// Optimal solution
// Time complexity: O(n), Space complexity: O(1) (excluding the output array)
var productExceptSelf = function(nums) {
    const result = new Array(nums.length).fill(1);
    let leftProduct = 1;
    for (let i = 0; i < nums.length; i++) {
        result[i] *= leftProduct;
        leftProduct *= nums[i];
    }
    let rightProduct = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    return result;
}