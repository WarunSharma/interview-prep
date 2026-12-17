// https://leetcode.com/problems/remove-nth-node-from-end-of-list/

// Brute Force Approach
function removeNthFromEnd(head, n) {
    let length = 0;
    let current = head;

    // Calculate the length of the linked list
    while (current) {
        length++;
        current = current.next;
    }

    // If n is equal to the length, remove the head node
    if (n === length) {
        return head.next;
    }

    // Find the node before the one we want to remove
    current = head;
    for (let i = 1; i < length - n; i++) {
        current = current.next;
    }

    // Remove the nth node from the end
    current.next = current.next.next;

    return head;
}

// Optimized Approach
function removeNthFromEndOptimized(head, n) {
    let dummy = new ListNode(0);
    dummy.next = head;
    let first = dummy;
    let second = dummy;

    // Move first pointer n+1 steps ahead
    for (let i = 0; i <= n; i++) {
        first = first.next;
    }

    // Move both pointers until first reaches the end
    while (first) {
        first = first.next;
        second = second.next;
    }

    // Remove the nth node from the end
    second.next = second.next.next;

    return dummy.next;
}