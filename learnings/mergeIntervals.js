let intervals = [[1,5], [4,6], [3,7], [6,8], [11,12]]

intervals.sort((a,b) => a[0]-b[0]);

console.log(intervals)
let result = [];

function isOverlapping(int1, int2) {
    if(int2[0] <= int1[1]) {
        return true; }
        return false;
}
let prev = intervals[0];
result.push(prev);
// [ [ 1, 5 ], [ 3, 7 ], [ 4, 6 ], [ 6, 8 ] ]
for(let i = 1 ; i < intervals.length; i++) {
   let curr = intervals[i];
   let prev = result[result.length - 1]
   if((curr[0] <= prev[1])) {
     let mergedInterval = [Math.min(prev[0], curr[0]), Math.max(prev[1], curr[1])]
     result.pop();
     result.push(mergedInterval)
   } else {
    result.push(curr);
   }
}

console.log(result);
