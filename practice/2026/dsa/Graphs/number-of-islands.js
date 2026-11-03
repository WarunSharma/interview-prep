
// https://leetcode.com/problems/number-of-islands/

// Brute force solution using DFS
var numIslands = function (grid) {
  let count = 0;

  const dfs = (i, j) => {
    if (
      i < 0 ||
      j < 0 ||
      i >= grid.length ||
      j >= grid[0].length ||
      grid[i][j] === "0"
    ) {
      return;
    }

    grid[i][j] = "0"; // Mark as visited

    dfs(i + 1, j); // down
    dfs(i - 1, j); // up
    dfs(i, j + 1); // right
    dfs(i, j - 1); // left
  };

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === "1") {
        count++;
        dfs(i, j);
      }
    }
  }

  return count;
};

// Brute force solution using BFS
var numIslandsBFS = function (grid) {
  let count = 0;

  const bfs = (i, j) => {
    const queue = [[i, j]];
    grid[i][j] = "0"; // Mark as visited

    while (queue.length > 0) {
      const [x, y] = queue.shift();

      const directions = [
        [1, 0], // down
        [-1, 0], // up
        [0, 1], // right
        [0, -1], // left
      ];

      for (const [dx, dy] of directions) {
        const newX = x + dx;
        const newY = y + dy;

        if (
          newX >= 0 &&
          newY >= 0 &&
          newX < grid.length &&
          newY < grid[0].length &&
          grid[newX][newY] === "1"
        ) {
          queue.push([newX, newY]);
          grid[newX][newY] = "0"; // Mark as visited
        }
      }
    }
  };

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === "1") {
        count++;
        bfs(i, j);
      }
    }
  }

  return count;
};

// Optimal solution using Union-Find (Disjoint Set Union)
class UnionFind {
  constructor(grid) {
    this.parent = [];
    this.rank = [];
    this.count = 0;

    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[0].length; j++) {
        if (grid[i][j] === "1") {
          const index = i * grid[0].length + j;
          this.parent[index] = index;
          this.rank[index] = 0;
          this.count++;
        }
      }
    }
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX !== rootY) {
      if (this.rank[rootX] > this.rank[rootY]) {
        this.parent[rootY] = rootX;
      } else if (this.rank[rootX] < this.rank[rootY]) {
        this.parent[rootX] = rootY;
      } else {
        this.parent[rootY] = rootX;
        this.rank[rootX]++;
      }
      this.count--;
    }
  }

  getCount() {
    return this.count;
  }
}

var numIslandsUnionFind = function (grid) {
  const uf = new UnionFind(grid);
  const directions = [
    [1, 0], // down
    [-1, 0], // up
    [0, 1], // right
    [0, -1], // left
  ];

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === "1") {
        const index = i * grid[0].length + j;
        for (const [dx, dy] of directions) {
          const newX = i + dx;
          const newY = j + dy;

          if (
            newX >= 0 &&
            newY >= 0 &&
            newX < grid.length &&
            newY < grid[0].length &&
            grid[newX][newY] === "1"
          ) {
            const newIndex = newX * grid[0].length + newY;
            uf.union(index, newIndex);
          }
        }
      }
    }
  }

  return uf.getCount();
};