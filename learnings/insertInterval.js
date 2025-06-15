let intervals = [[1, 5], [4, 6], [3, 7], [6, 8], [11, 12]]

intervals.sort((a, b) => a[0] - b[0]);

console.log(intervals)

function isOverlapping(int1, int2) {
    if (int2[0] <= int1[1]) {
        return true;
    }
    return false;
}
let r = 0;
let newinterval = [8, 11]
let result = [];
while(r < intervals.length && intervals[r][1] < newinterval[0]) {
    result.push(intervals[r]);
    r++;
}

while(r < intervals.length && intervals[r][0] <= newinterval[1]) {
   newinterval = [Math.min(intervals[r][0], newinterval[0]), Math.max(intervals[r][1], newinterval[1])];
   r++;
}

result.push(newinterval)

while(r < intervals.length) {
    result.push(intervals[r]);
    r++;
}