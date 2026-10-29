
// https://leetcode.com/problems/koko-eating-bananas

// Brute force solution
var minEatingSpeed = function(piles, h) {
    let maxPile = Math.max(...piles);
    for (let k = 1; k <= maxPile; k++) {
        let hours = 0;
        for (let pile of piles) {
            hours += Math.ceil(pile / k);
        }
        if (hours <= h) {
            return k;
        }
    }
    return maxPile;
};

// Binary search solution
var minEatingSpeed = function(piles, h) {
    let left = 1;
    let right = Math.max(...piles);
    
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        let hours = 0;
        
        for (let pile of piles) {
            hours += Math.ceil(pile / mid);
        }
        
        if (hours <= h) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    
    return left;
};