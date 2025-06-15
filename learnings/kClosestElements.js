// JavaScript program to find k closest elements to a given value

// Function to find k closest elements to a given value
function printKClosest(arr, k, x) {
    let n = arr.length;
    let low = 0, high = n - 1, pos = -1;

    // Binary search to find last element less than x
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (arr[mid] < x) {
            pos = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    let left = pos, right = pos + 1;
    
    // If value at right index is x, increment 
    if (right < n && arr[right] === x) right++;
    
    let res = [];
    
    while (left >= 0 && right < n && res.length < k) {
        let leftDiff = Math.abs(arr[left] - x);
        let rightDiff = Math.abs(arr[right] - x);
        
        if (leftDiff < rightDiff) {
            res.push(arr[left]);
            left--;
        }
        else {
            res.push(arr[right]);
            right++;
        }
    }
    
    // If k elements are not filled 
    while (left >= 0 && res.length < k) {
        res.push(arr[left]);
        left--;
    }
    
    while (right < n && res.length < k) {
        res.push(arr[right]);
        right++;
    }
    
    return res;
}

let arr = [12, 16, 22, 30, 35, 39, 42, 45, 48, 50, 53, 55, 56];
let k = 4, x = 35;
let res = printKClosest(arr, k, x);
console.log(res.join(' '));