// https://leetcode.com/problems/reverse-linked-list/

// Brute force solution using iteration
var reverseList = function(head) {
    let prev = null;
    let curr = head;

    while (curr) {
        let nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }

    return prev;
};

// Brute force solution using recursion
var reverseList = function(head) {
    if (!head || !head.next) {
        return head;
    }

    let newHead = reverseList(head.next);
    head.next.next = head;
    head.next = null;

    return newHead;
};

// Brute force solution using stack
var reverseList = function(head) {
    let stack = [];
    let curr = head;

    while (curr) {
        stack.push(curr);
        curr = curr.next;
    }

    if (stack.length === 0) {
        return null;
    }

    let newHead = stack.pop();
    curr = newHead;

    while (stack.length > 0) {
        curr.next = stack.pop();
        curr = curr.next;
    }

    curr.next = null;

    return newHead;
};