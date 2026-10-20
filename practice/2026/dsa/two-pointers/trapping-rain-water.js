
// https://leetcode.com/problems/trapping-rain-water/

// Brute force solution
// Time complexity: O(n^2), Space complexity: O(1)
var trap = function(height) {
    let totalWater = 0;
    for (let i = 0; i < height.length; i++) {
        let leftMax = 0;
        let rightMax = 0;

        // Find the maximum height to the left of the current index
        for (let j = 0; j <= i; j++) {
            leftMax = Math.max(leftMax, height[j]);
        }

        // Find the maximum height to the right of the current index
        for (let j = i; j < height.length; j++) {
            rightMax = Math.max(rightMax, height[j]);
        }

        // Calculate the water trapped at the current index
        totalWater += Math.min(leftMax, rightMax) - height[i];
    }
    return totalWater;
};

// Optimal solution
// Time complexity: O(n), Space complexity: O(1)
var trap = function(height) {
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let totalWater = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                totalWater += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                totalWater += rightMax - height[right];
            }
            right--;
        }
    }
    return totalWater;
};