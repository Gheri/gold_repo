import Heap from "heap";

let minHeap = new Heap((a,b) => a.val-b.val);

let arr0 = [];

let arr1 = [1,2,3];
let arr2 = [2,3,6];
let arr3 = [4,5,6];

arr0.push(arr1);
arr0.push(arr2);
arr0.push(arr3);

for(let i = 0 ; i < 3; i++) {
   minHeap.push({val: arr0[i][0], arrIndex: i , elementIndex: 0});    
}

let results = []
let k = 5;
let count = 0;
while(!minHeap.empty()) {
    let minElement = minHeap.pop();
    count++;
    if(count == k) {
        console.log(minElement.val);
        break;
    }
    let nextIndex = minElement.elementIndex + 1;
    let arrIndex = minElement.arrIndex;
    if(nextIndex < arr0[arrIndex].length) {
        minHeap.push({val: arr0[arrIndex][nextIndex], arrIndex, elementIndex: nextIndex })
    }
}

console.log(results)