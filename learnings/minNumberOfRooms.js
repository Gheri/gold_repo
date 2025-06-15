import Heap from "heap";
let tasks = [[1,7], [8,13], [5,6], [10,14], [6,7]];
// let tasks = [[9,12], [9,10], [10,12], [10,16]]

let minHeap1 = new Heap(function(a,b) {
    if(a[0] == b[0]){
        return a[1] - b[1];
    }
    return a[0] - b[0];
})

for(let i = 0 ; i < tasks.length ; i++) {
    minHeap1.push(tasks[i]);
}

let minHeap2 = new Heap(function(a,b) {
    return a[1] - b[1];
})

while(minHeap1.size() != 0) {
    
    if (minHeap2.size() == 0) {
        minHeap2.push(minHeap1.pop());
        continue;
    }
    let currentElement = minHeap1.peek();
    if(currentElement[0] < minHeap2.peek()[1]) {
        minHeap2.push(minHeap1.pop());
    } else {
        let newTime = minHeap2.pop()
        newTime[1] = minHeap1.pop()[1]
        minHeap2.push(newTime)
    }
}

console.log(minHeap2.size())