
// https://leetcode.com/problems/group-anagrams

// Brute force solution
var groupAnagrams = function(strs) {
    let map = new Map();
    for(let str of strs) {
        let sortedStr = str.split('').sort().join('');
        if(map.has(sortedStr)) {
            map.get(sortedStr).push(str);
        } else {
            map.set(sortedStr, [str]);
        }
    }
    return Array.from(map.values());
};

// Optimal solution
var groupAnagrams = function(strs) {
    let map = new Map();
    for(let str of strs) {
        let count = new Array(26).fill(0);
        for(let ch of str) {
            count[ch.charCodeAt(0) - 97]++;
        }
        let key = count.join('#');
        if(map.has(key)) {
            map.get(key).push(str);
        } else {
            map.set(key, [str]);
        }
    }
    return Array.from(map.values());
};