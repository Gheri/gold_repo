let nums = [2,3,1,2,4,3]
let target = 7;

let l = 0;
let r = 0;
let minLen = Infinity;
let sum = 0;
while(r < nums.length) {
    let curr = nums[r]; // 2
    sum = sum + curr;
    while(sum >=target) {
        minLen = Math.min(minLen, r-l+1); // 4
        sum -= nums[l];
        l++;
    }
    r++;
}

console.log(minLen)

// sum = 8, minLeng = 4, 