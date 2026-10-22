
// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/

// Brute force solution
var lowestCommonAncestor = function(root, p, q) {
    if (!root) return null;
    if (root === p || root === q) return root;

    let left = lowestCommonAncestor(root.left, p, q);
    let right = lowestCommonAncestor(root.right, p, q);

    if (left && right) return root;
    return left ? left : right;
};

// Optimal solution
var lowestCommonAncestor = function(root, p, q) {
    if (!root) return null;

    let stack = [root];
    let parentMap = new Map();
    parentMap.set(root, null);

    while (!parentMap.has(p) || !parentMap.has(q)) {
        let node = stack.pop();

        if (node.left) {
            parentMap.set(node.left, node);
            stack.push(node.left);
        }
        if (node.right) {
            parentMap.set(node.right, node);
            stack.push(node.right);
        }
    }

    let ancestors = new Set();
    while (p) {
        ancestors.add(p);
        p = parentMap.get(p);
    }

    while (!ancestors.has(q)) {
        q = parentMap.get(q);
    }

    return q;
};