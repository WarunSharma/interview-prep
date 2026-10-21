
// https://leetcode.com/problems/binary-tree-level-order-traversal

// Breath-first search (BFS) solution
var levelOrder = function(root) {
    if (!root) return [];
    let result = [];
    let queue = [root];

    while (queue.length) {
        let size = queue.length;
        let level = [];
        for (let i = 0; i < size; i++) {
            let node = queue.shift();
            level.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(level);
    }

    return result;
};

// Depth-first search (DFS) solution
var levelOrder = function(root) {
    if (!root) return [];
    let result = [];

    const dfs = (node, level) => {
        if (!node) return;
        if (result.length === level) {
            result.push([]);
        }
        result[level].push(node.val);
        dfs(node.left, level + 1);
        dfs(node.right, level + 1);
    };

    dfs(root, 0);
    return result;
};