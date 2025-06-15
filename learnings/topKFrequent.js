import Heap from 'heap';

function topKFrequent(nums, k) {
    const freqMap = new Map();

    // Step 1: Build frequency map
    for (let num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }

    // Step 2: Build min-heap by frequency
    const minHeap = new Heap((a, b) => a.freq - b.freq);

    for (let [num, freq] of freqMap.entries()) {
        minHeap.push({ num, freq });

        if (minHeap.size() > k) {
            minHeap.pop(); // remove the element with lowest frequency
        }
    }

    // Step 3: Extract elements from heap
    const result = [];
    while (!minHeap.empty()) {
        result.push(minHeap.pop().num);
    }

    return result.reverse(); // reverse if you want most frequent first
}

// Example
console.log(topKFrequent([1,1,1,2,2,3,4,4,4,4], 2)); // Output: [1, 4]
