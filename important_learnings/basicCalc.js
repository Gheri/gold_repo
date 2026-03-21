let opStk = [];
let numStk = [];

function isNumber(ch) {
    return !isNaN(ch);
}

function precedence(op) {
    if (op === "+" || op === "-") return 1;
    if (op === "*" || op === "/") return 2;
    return 0;
}

function ApplyOp(num1, num2, op) {
    if (op == "+") return num1 + num2;
    if (op == "-") return num1 - num2;
    if (op == "*") return num1 * num2;
    if (op == "/") return Math.floor(num1 / num2);
}

let input = "(1+(4+5+2)-3)+(6+8)";

for (const ch of input) {
    if (ch === " ") continue;

    if (ch === "(") {
        opStk.push(ch);
    } else if (isNumber(ch)) {
        numStk.push(Number(ch));
    } else if (ch === ")") {
        while (opStk.length && opStk[opStk.length - 1] !== "(") {
            let op = opStk.pop();
            let b = numStk.pop();
            let a = numStk.pop();
            numStk.push(ApplyOp(a, b, op));
        }
        opStk.pop(); // remove "("
    } else {
        while (
            opStk.length &&
            precedence(opStk[opStk.length - 1]) >= precedence(ch)
        ) {
            let op = opStk.pop();
            let b = numStk.pop();
            let a = numStk.pop();
            numStk.push(ApplyOp(a, b, op));
        }
        opStk.push(ch);
    }
}

while (opStk.length) {
    let op = opStk.pop();
    let b = numStk.pop();
    let a = numStk.pop();
    numStk.push(ApplyOp(a, b, op));
}

console.log(numStk[0]); // ✅ 23