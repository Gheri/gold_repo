let intervalList1 = [[1,4], [5,6], [7,9]];
let intervalList2 = [[3,5], [6,7], [8,9]];

let i = 0;
let j = 0;
let results = [];
function isOverlapping(interval1, interval2) {
    return interval1[0] <= interval2[1] && interval2[0] <= interval1[1];
}

while(i < intervalList1.length && j < intervalList2.length) {
    if(isOverlapping(intervalList1[i], intervalList2[j])) {
        results.push([Math.max(intervalList1[i][0], intervalList2[j][0]), Math.min(intervalList1[i][1], intervalList2[j][1])])
       
    }
    if(intervalList1[i][1] <  intervalList2[j][1]) {
        i++;
    } else if (intervalList1[i][1] >  intervalList2[j][1]) {
        j++;
    } else {
        i++; j++;
    }
}

console.log(results)