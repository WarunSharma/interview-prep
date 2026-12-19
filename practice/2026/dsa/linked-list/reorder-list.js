// https://leetcode.com/problems/reorder-list/

// Brute Force Approach
var reorderList = function(head) {
    if (!head || !head.next) return head;

    let arr = [];
    let current = head;

    while (current) {
        arr.push(current);
        current = current.next;
    }

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        arr[left].next = arr[right];
        left++;
        if (left === right) break;
        arr[right].next = arr[left];
        right--;
    }

    arr[left].next = null; // Set the next of the last node to null
};

// Optimal Approach
var reorderList = function(head) {
    if (!head || !head.next) return head;

    // Step 1: Find the middle of the linked list
    let slow = head;
    let fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Step 2: Reverse the second half of the linked list
    let prev = null;
    let current = slow;

    while (current) {
        let nextNode = current.next;
        current.next = prev;
        prev = current;
        current = nextNode;
    }

    // Step 3: Merge the two halves
    let first = head;
    let second = prev;

    while (second.next) {
        let temp1 = first.next;
        let temp2 = second.next;

        first.next = second;
        second.next = temp1;

        first = temp1;
        second = temp2;
    }
}