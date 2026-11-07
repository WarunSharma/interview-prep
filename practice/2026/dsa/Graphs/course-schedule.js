
// https://leetcode.com/problems/course-schedule/

// Brute force solution using DFS
var canFinish = function(numCourses, prerequisites) {
    const graph = Array.from(
        { length: numCourses },
        () => []
    );

    // Build directed graph
    for (let [course, prerequisite] of prerequisites) {
        graph[prerequisite].push(course);
    }

    // 0 = Unvisited
    // 1 = Visiting
    // 2 = Visited
    const visited = new Array(numCourses).fill(0);

    function dfs(course) {
        // Cycle detected
        if (visited[course] === 1) {
            return false;
        }

        // Already completely explored
        if (visited[course] === 2) {
            return true;
        }

        // Mark as visiting
        visited[course] = 1;

        for (let neighbor of graph[course]) {
            if (!dfs(neighbor)) {
                return false;
            }
        }

        // All neighbors explored successfully
        visited[course] = 2;

        return true;
    }

    // Check every course
    for (let course = 0; course < numCourses; course++) {
        if (!dfs(course)) {
            return false;
        }
    }

    return true;
};

// Brute force solution using BFS (Kahn's Algorithm)
var canFinish = function(numCourses, prerequisites) {
    let graph = Array.from({length: numCourses}, () => []);
    let inDegree = new Array(numCourses).fill(0);

    for (let [course, prerequisite] of prerequisites) {
        graph[prerequisite].push(course);
        inDegree[course]++;
    }

    let queue = [];

    for (let i = 0; i < numCourses; ++i) {
        if (inDegree[i] === 0)
            queue.push(i);
    }

    let completed = 0;
    let head = 0

    while (head < queue.length) {
        let course = queue[head++];
        ++completed;

        for (let nextCourse of graph[course]) {
            inDegree[nextCourse]--;

            if (inDegree[nextCourse] === 0) {
                queue.push(nextCourse)
            }
        }
    }

    return numCourses === completed;
};