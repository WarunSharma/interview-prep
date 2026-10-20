
// https://leetcode.com/problems/maximum-depth-of-binary-tree

// Brute force solution
var maxDepth = function(root) {
    if (!root) return 0;
    let leftDepth = maxDepth(root.left);
    let rightDepth = maxDepth(root.right);
    return Math.max(leftDepth, rightDepth) + 1;
};

// Optimal solution
var maxDepth = function(root) {
    if (!root) return 0;
    let queue = [root];
    let depth = 0;

    while (queue.length) {
        let size = queue.length;
        for (let i = 0; i < size; i++) {
            let node = queue.shift();
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        depth++;
    }

    return depth;
};