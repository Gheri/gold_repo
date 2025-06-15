
import Heap from "heap"

let meetingTimes = [[[1,2], [5,6]], [[1,3]], [[4,10]]]

let heap = new Heap(function(a,b) {
    if(a[0] == b[0]) {
        return a[1]- b[1];
    } else {
        return a[0]- b[0];
    }
})

function isOverlap(element1, element2) {
    return Math.max(element1[0], element2[0]) <= Math.min(element1[1], element1[1])
}

for(let i = 0 ; i < meetingTimes.length ; i++) {
    for (let j = 0; j < meetingTimes[i].length; j++) {
        heap.push(meetingTimes[i][j])
    }
}
let results = [];
let size = heap.size();
while(heap.size() > 1) {
    let element1 = heap.pop();
    let element2 = heap.peek();
    if(isOverlap(element1, element2)) {
        let mergedElement = [Math.min(element1[0], element2[0]), Math.max(element1[1], element2[1])];
        heap.pop();
        heap.push(mergedElement);
    } else {
       results.push([Math.min(element1[1], element2[1]), Math.max(element1[0], element2[0])])
    }
}

console.log(results);