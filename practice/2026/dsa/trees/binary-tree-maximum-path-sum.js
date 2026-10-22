
// https://leetcode.com/problems/binary-tree-maximum-path-sum/

// Depth-first search (DFS) solution
var maxPathSum = function(root) {
    let maxSum = -Infinity;
    
    const dfs = (node) => {
        if (!node) return 0;
        
        const left = Math.max(dfs(node.left), 0);
        const right = Math.max(dfs(node.right), 0);
        
        maxSum = Math.max(maxSum, left + right + node.val);
        
        return Math.max(left, right) + node.val;
    }
    
    dfs(root);
    
    return maxSum;
};

// Breadth-first search (BFS) solution
var maxPathSumBFS = function(root) {
    if (!root) return 0;
    
    let maxSum = -Infinity;
    const queue = [root];
    
    while (queue.length > 0) {
        const node = queue.shift();
        
        const left = Math.max(maxPathSumBFS(node.left), 0);
        const right = Math.max(maxPathSumBFS(node.right), 0);
        
        maxSum = Math.max(maxSum, left + right + node.val);
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    
    return maxSum;
};