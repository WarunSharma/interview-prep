
// https://leetcode.com/problems/rotting-oranges

// Brute force solution using BFS
var orangesRotting = function(grid) {
    let timeToRot = 0;
    let fresh = 0;
    let queue = [];
    let idx = 0;

    for (let i = 0; i < grid.length; ++i) {
        for (let j = 0; j < grid[i].length; ++j) {
            if (grid[i][j] === 2) {
                queue.push([i, j]);
            }
            else if (grid[i][j] === 1) {
                fresh++;
            }
        }
    }

    const directions = [
        [-1, 0], [0, 1], [1, 0], [0, -1]
    ];

    while (idx < queue.length && fresh > 0) {
        let size = queue.length - idx;

        while (size--) {
            let [i, j] = queue[idx++];

            for (let [x, y] of directions) {
                let newI = i + x;
                let newJ = j + y;

                if (
                    newI >= 0 && newI < grid.length &&
                    newJ >= 0 && newJ < grid[0].length &&
                    grid[newI][newJ] === 1
                ) {
                    grid[newI][newJ] = 2;
                    fresh--;
                    queue.push([newI, newJ]);
                }
            }
        }

        timeToRot++;
    }

    return fresh === 0 ? timeToRot : -1;
};

// Brute force solution using DFS
var orangesRotting = function(grid) {
    let timeToRot = 0;
    let fresh = 0;

    for (let i = 0; i < grid.length; ++i) {
        for (let j = 0; j < grid[i].length; ++j) {
            if (grid[i][j] === 1) {
                fresh++;
            }
        }
    }

    const directions = [
        [-1, 0], [0, 1], [1, 0], [0, -1]
    ];

    function dfs(i, j, time) {
        if (
            i < 0 || i >= grid.length ||
            j < 0 || j >= grid[0].length ||
            grid[i][j] === 0 ||
            (grid[i][j] > 1 && grid[i][j] <= time)
        ) {
            return;
        }

        grid[i][j] = time;

        for (let [x, y] of directions) {
            dfs(i + x, j + y, time + 1);
        }
    }

    for (let i = 0; i < grid.length; ++i) {
        for (let j = 0; j < grid[i].length; ++j) {
            if (grid[i][j] === 2) {
                dfs(i, j, 2);
            }
        }
    }

    for (let i = 0; i < grid.length; ++i) {
        for (let j = 0; j < grid[i].length; ++j) {
            if (grid[i][j] === 1) {
                return -1;
            }
            timeToRot = Math.max(timeToRot, grid[i][j]);
        }
    }

    return timeToRot - 2;
};