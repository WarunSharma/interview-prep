// https://leetcode.com/problems/valid-palindrome

// Brute force solution
// Time complexity: O(n), Space complexity: O(n)
var isPalindrome = function (s) {
  const cleanedString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return cleanedString === cleanedString.split("").reverse().join("");
};

// Optimal solution
// Time complexity: O(n), Space complexity: O(1)
var isPalindrome = function (s) {
  let left = 0;
  let right = s.length - 1;

  const isAlphanumeric = (char) => {
    return (
      (char >= "a" && char <= "z") ||
      (char >= "A" && char <= "Z") ||
      (char >= "0" && char <= "9")
    );
  };

  while (left < right) {
    while (left < right && !isAlphanumeric(s[left])) {
      left++;
    }

    while (left < right && !isAlphanumeric(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
};
