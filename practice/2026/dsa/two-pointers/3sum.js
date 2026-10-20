
// https://leetcode.com/problems/3sum

// Brute force solution
// Time complexity: O(n^3), Space complexity: O(n)
var threeSum = function (nums) {
    let result = [];
    let set = new Set();

    for (let i = 0; i < nums.length - 2; ++i) {
        for (let j = i + 1; j < nums.length - 1; ++j) {
            for (let k = j + 1; k < nums.length; ++k) {
                if (nums[i] + nums[j] + nums[k] === 0) {
                    let sorted = [nums[k], nums[j], nums[i]].sort((a, b) => a - b);
                    if (set.has(sorted.join(""))) {
                        continue;
                    }
                    else {
                        result.push(sorted);
                        set.add(sorted.join(""));
                    }
                }
            }
        }
    }

    return result;
};

// Another brute force solution
// Time complexity: O(n^3), Space complexity: O(n)
var threeSum = function (nums) {
  const result = [];
  const n = nums.length;

  for (let i = 0; i < n - 2; i++) {
    for (let j = i + 1; j < n - 1; j++) {
      for (let k = j + 1; k < n; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          const triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
          if (!result.some((r) => r.toString() === triplet.toString())) {
            result.push(triplet);
          }
        }
      }
    }
  }

  return result;
};

// Optimal solution
// Time complexity: O(n^2), Space complexity: O(n)
var threeSum = function (nums) {
  const result = [];
  const n = nums.length;

  // Sort the array to use two pointers
  nums.sort((a, b) => a - b);

  for (let i = 0; i < n - 2; i++) {
    // Skip duplicates for the first number
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);

        // Skip duplicates for the second number
        while (left < right && nums[left] === nums[left + 1]) left++;
        // Skip duplicates for the third number
        while (left < right && nums[right] === nums[right - 1]) right--;

        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
};