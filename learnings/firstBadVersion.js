function solution(isBadVersion) {
    return function(n) {
      let left = 1;
      let right = n;
  
      while (left <= right) {
        const midpoint = left + Math.floor((right - left) / 2);
  
        if (isBadVersion(midpoint)) {
          right = midpoint - 1; // don't exclude midpoint, it might be the first bad version
        } else {
          left = midpoint + 1;
        }
      }
  
      // left == right and it's the first bad version
      return left;
    };
  }
  