import Heap from "heap";

function kthSmallest(matrix, k) {
  const n = matrix.length;
  const minHeap = new Heap((a, b) => a.val - b.val);

  // Insert the first element of each row into the heap
  for (let row = 0; row < Math.min(n, k); row++) {
    minHeap.push({ val: matrix[row][0], row: row, col: 0 });
  }

  let count = 0;
  let result;

  while (count < k) {
    const { val, row, col } = minHeap.pop();
    result = val;
    count++;

    if (col + 1 < n) {
      minHeap.push({ val: matrix[row][col + 1], row: row, col: col + 1 });
    }
  }

  return result;
}

// Example usage:
const matrix = [
  [1, 5, 9],
  [10, 11, 13],
  [12, 13, 15]
];
const k = 8;

console.log(kthSmallest(matrix, k)); // Output: 13
