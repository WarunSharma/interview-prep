
// https://leetcode.com/problems/clone-graph

// Brute force solution using DFS
var cloneGraph = function (node) {
  if (!node) return null;

  const map = new Map();

  const dfs = (n) => {
    if (map.has(n)) return map.get(n);

    const clone = new Node(n.val);
    map.set(n, clone);

    for (const neighbor of n.neighbors) {
      clone.neighbors.push(dfs(neighbor));
    }

    return clone;
  };

  return dfs(node);
};

// Brute force solution using BFS
var cloneGraphBFS = function (node) {
  if (!node) return null;

  const map = new Map();
  const queue = [node];
  const clone = new Node(node.val);
  map.set(node, clone);

  while (queue.length > 0) {
    const current = queue.shift();

    for (const neighbor of current.neighbors) {
      if (!map.has(neighbor)) {
        const neighborClone = new Node(neighbor.val);
        map.set(neighbor, neighborClone);
        queue.push(neighbor);
      }
      map.get(current).neighbors.push(map.get(neighbor));
    }
  }

  return clone;
};

