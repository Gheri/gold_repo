let arr = [100,200,100,200,500,700]

let maxSum = 0;

for(let i = 0; i < arr.length ; i++) {
    for(let j = i+2; j < arr.length; j++) {
        if( i == j || Math.abs(i-j) == 1) {
            continue;
        }
        let sum = arr[i] + arr[j];
        maxSum = Math.max(sum, maxSum);
        console.log(maxSum);
    }
}

console.log(maxSum);