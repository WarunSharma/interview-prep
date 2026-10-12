
// https://leetcode.com/problems/valid-anagram/

// Brute force solution
var isAnagram = function(s, t) {
    if(s.length !== t.length) return false;
    let sArr = s.split('').sort();
    let tArr = t.split('').sort();
    for(let i=0; i<sArr.length; i++){
        if(sArr[i] !== tArr[i]) return false;
    }
    return true;
};

// Optimal solution
var isAnagram = function(s, t) {
    let freq = new Map();

    for(let ch of s) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }

    for(let ch of t) {
        if (freq.has(ch)) {
            freq.set(ch, freq.get(ch) - 1);
            if(freq.get(ch) === 0)
                freq.delete(ch);
        }
        else
            return false;
    }

    return freq.size === 0;
};