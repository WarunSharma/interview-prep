// https://leetcode.com/problems/linked-list-cycle

// Brute Force Approach
var hasCycle = function(head) {
    let current = head;
    let visitedNodes = new Set();

    while (current !== null) {
        if (visitedNodes.has(current)) {
            return true;
        }
        visitedNodes.add(current);
        current = current.next;
    }

    return false;
};

// Optimized Approach
var hasCycle = function(head) {
    if (head === null || head.next === null) return false;

    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }

    return false;
};