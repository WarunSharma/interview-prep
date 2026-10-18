
// https://leetcode.com/problems/climbing-stairs/

// Brute force solution using recursion
// Time: O(2^n). Space: O(n).
var climbStairs = function(n) {
    if (n === 1)
        return 1;
    if (n === 2)
        return 2;

    return climbStairs(n - 1) + climbStairs(n - 2);
};

// Better solution using Dynamic programming
// Time: O(n). Space: O(n).
var climbStairs = function(n) {
    let stairs = new Array(n + 1).fill(0);
    stairs[0] = 1;

    for (let i = 1; i < n + 1; ++i) {
        if (i - 2 >= 0) {
            stairs[i] += stairs[i - 2];
        }
        if (i - 1 >= 0) {
            stairs[i] += stairs[i - 1];
        }
    }
    return stairs[n];
};

// Optimal solution using Dynamic programming with constant space
// Time: O(n). Space: O(1).
var climbStairs = function(n) {
    if (n === 1)
        return 1;
    let first = 1, second = 1, third = 0;

    for (let i = 2; i < n + 1; ++i) {
        third = first + second
        first = second;
        second = third;
    }

    return third;
};