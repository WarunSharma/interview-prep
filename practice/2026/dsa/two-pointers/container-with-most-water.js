
// https://leetcode.com/problems/container-with-most-water/

// Brute force solution
// Time complexity: O(n^2), Space complexity: O(1)
var maxArea = function(height) {
    let maxArea = 0;
    for (let i = 0; i < height.length; i++) {
        for (let j = i + 1; j < height.length; j++) {
            const area = Math.min(height[i], height[j]) * (j - i);
            maxArea = Math.max(maxArea, area);
        }
    }
    return maxArea;
};

// Optimal solution
// Time complexity: O(n), Space complexity: O(1)
// Recall: Start widest; the shorter wall limits the area. Move it inward,
// since moving the taller wall only narrows the container without raising its limiting height.
var maxArea = function(height) {
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;

    while (left < right) {
        const area = Math.min(height[left], height[right]) * (right - left);
        maxArea = Math.max(maxArea, area);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return maxArea;
};