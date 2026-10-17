
// https://leetcode.com/problems/daily-temperatures/

// Brute force solution
// Time Complexity: O(n^2), Space Complexity: O(n); where n = length of T
var dailyTemperaturesBruteForce = function(T) {
    const result = new Array(T.length).fill(0);

    for (let i = 0; i < T.length; i++) {
        for (let j = i + 1; j < T.length; j++) {
            if (T[j] > T[i]) {
                result[i] = j - i;
                break;
            }
        }
    }

    return result;
};

// Optimal solution
// Time Complexity: O(n), Space Complexity: O(n); where n = length of T
var dailyTemperatures = function(T) {
    const result = new Array(T.length).fill(0);
    const stack = [];

    for (let i = 0; i < T.length; i++) {
        while (stack.length && T[i] > T[stack[stack.length - 1]]) {
            const idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }

    return result;
};