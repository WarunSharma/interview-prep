
// https://leetcode.com/problems/validate-binary-search-tree

// Brute force solution
var isValidBST = function(root) {
    if (!root) return true;
    
    const inorder = [];
    
    const dfs = (node) => {
        if (!node) return;
        dfs(node.left);
        inorder.push(node.val);
        dfs(node.right);
    }
    
    dfs(root);
    
    for (let i = 1; i < inorder.length; i++) {
        if (inorder[i] <= inorder[i - 1]) {
            return false;
        }
    }
    
    return true;
};

// Optimal solution
var isValidBST = function(root) {
    const validate = (node, min, max) => {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
    
    return validate(root, -Infinity, Infinity);
};
