let num = 5;

function square_1(number) {
    let num = number;
    let result = 0;
    while(num>0) {
        let remainder = num % 10;
        result = result + (remainder * remainder);
        num = Math.floor(num/10);
    }
    return result;
}

function square(number) {
    const sum = new String(number).split('').reduce((accumulator, currentValue) => parseInt(accumulator) + parseInt(currentValue) * parseInt(currentValue), 0);
    return parseInt(sum);
}

let fast = square(square(num));
let slow = square(num);
console.log(fast);
console.log(slow);
while(fast != 1 && fast != slow) {
    fast = square(square(fast));
    slow = square(slow);
    console.log(fast);
}

if(fast == 1) {
    console.log("this is happy nu,ber");
} else {
    console.log("No");
}