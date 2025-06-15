let arr = [5, 1, 2, 3, 4];  // Rotated sorted array
console.log(binarySearch(arr, 5));  // Should return 0
  // Should return 4


function binarySearch(arr, key) {
    let low = 0;
    let high = arr.length - 1;
    let mid = -1;
    while (low <= high) {
        mid = Math.floor((low + high) / 2);
        if (arr[mid] == key) {
            return mid;
        }

        if(arr[low] <= arr[mid]) {
            if(arr[low] <= key && key <= arr[mid]) {
                high = mid -1;
            } else {
                low = mid + 1;
            }
        }
        if(arr[mid] <= arr[high]) {
            if(arr[mid] <= key && key <= arr[high]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

    }
    return -1;
}

console.log(binarySearch(arr, 5));