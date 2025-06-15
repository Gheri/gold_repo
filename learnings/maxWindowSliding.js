function unOptimized() {
    let nums = [1, 3, -1, -3, 5, 3, 6, 7]
    let k = 3
    let result = [];
    // fidning first maximum
    let max = -Infinity;

    for (let i = 0; i < k; i++) {
        if (max < nums[i]) {
            max = nums[i];
        }
    }
    result.push(max);
    let windowStart = 0;
    let windowEnd = 2;
    do {
        let itemRemoved = nums[windowStart];
        let itemToBeAdded = nums[windowEnd + 1];
        windowStart++;
        windowEnd++;
        if (windowStart <= nums.length - k && windowEnd < nums.length) {

        } else {
            break;
        }
        if (itemToBeAdded >= result[result.length - 1]) {
            result.push(itemToBeAdded);
        } else {
            if (itemRemoved < result[result.length - 1]) {
                result.push(result[result.length - 1]);
            } else {
                let max = Infinity;
                for (let i = windowStart; i <= windowEnd; i++) {
                    if (max < nums[i]) {
                        max = nums[i];
                    }
                }
                result.push(max)
            }
        }
    } while (true)

    console.log(result);
}

let nums = [1, 3, -1, -3, 5, 3, 6, 7]
let k = 3
let result = [];
let dequeue = []
dequeue.push(nums[0]) // [3,-1]
for(let i = 1 ; i < nums.length; i++) {
    let currentElement = nums[i];
    if(i - k + 1 > dequeue[0]) {
       dequeue.shift();
    }
    while(nums[dequeue[dequeue.length - 1]] <= currentElement) {
        dequeue.shift();
    }
    dequeue.push(i);
    if( i >= k -1) {
        result.push(nums[dequeue[0]]);
    }
}

console.log(result);