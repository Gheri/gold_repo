import Heap from "heap";

let maxHeap = new Heap((a,b) => b-a); // first half [7,6]
let minheap = new Heap((a,b) => a-b); // second half [8, 9]

let array = [6,7,8,1,2,3,4,5]; // answr should be 5

if(array.length == 1) {
    console.log(array[0])
} else if (array.length == 2) {
   console.log((array[0] + array[1])/2);
} else {
    let firstElement = array[0];
    let secondElement = array[1];
    let minElement = Math.min(firstElement,secondElement);
    let maxElement = Math.max(firstElement,secondElement);

    maxHeap.push(minElement);
    minheap.push(maxElement);

    for(let j = 2; j < array.length ; j++) {
        let curr = array[j];
        if(curr < maxHeap.peek()) {
            maxHeap.push(curr);
        } else {
            minheap.push(curr);
        }

        if(maxHeap.size() > minheap.size()) {
            let topElement = maxHeap.pop();
            minheap.push(topElement);
        } else if (minheap.size() - maxHeap.size() > 1) {
            let topElement = minheap.pop();
            maxHeap.push(topElement);
        }
    }
}

if(minheap.size() == maxHeap.size()) {
    let topElement1 = minheap.peek();
    let topElement2 = maxHeap.peek();
    console.log("median is " + (topElement1 + topElement2)/2)
} else {
    console.log("median is " + minheap.peek())
}

console.log(minheap);
console.log(maxHeap);

