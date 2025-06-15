import Heap from 'heap';

function findKthLargest(nums, k) {
    const minHeap = new Heap((a, b) => a - b); // Min-Heap

    for (let num of nums) {
        minHeap.push(num);

        if (minHeap.size() > k) {
            minHeap.pop(); // Remove the smallest to keep size at k
        }
    }

    return minHeap.peek(); // kth largest element
}

// Example
console.log(findKthLargest([3,2,1,5,6,4], 2)); // Output: 5
