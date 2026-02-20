let input = "(()";
let stack = [-1];
let result = 0;

for (let i = 0; i < input.length; i++) {
    if (input[i] === "(") {
        stack.push(i);
    } else {
        stack.pop();
        if (stack.length === 0) {
            stack.push(i);
        } else {
            result = Math.max(result, i - stack[stack.length - 1]);
        }
    }
}

console.log(result);

/*
let input = ")((()))";
let stack = 0;
let isValid = true;

for (let ch of input) {
    if (ch === "(") {
        stack++;
    } else {
        if (stack === 0) {
            isValid = false;
            break;
        }
        stack--;
    }
}

if (stack !== 0) isValid = false;

console.log(isValid);
*/