let arr = [1,2,2,2,1,1]
let stack = [];
stack.push(arr[0]);
let i = 1;
while(i< arr.length) {
    if(arr[i] == stack[stack.length - 1]) {
        while(i < arr.length && arr[i] == stack[stack.length - 1]) {
            i++;
        }
        stack.pop();
    } else {
        stack.push(arr[i]);
        i++;
    }
}

console.log(stack);