
let output = 23;

let opStk = [];
let numStk = [];
let supportedOps = ["(", "+", "-", "*", "/"]
function isNumber(ch) {
    let number = new Number(ch);
    return number != Number.NaN;
}

function isTopHighPrecendence(top, curr) {
    if((top == "*" || top == "/" || top =="+" || top == "-") && (curr == "+"|| curr == "-")) {
        return true;
    }
    return false;
}

function ApplyOp(num1, num2, op) {
    if(op == "+") {
        return parseInt(num1 + num2);
    } else if (op == "-") {
        return parseInt(num1 - num2);
    } else if (op == "*") {
        return parseInt(num1 * num2);
    } else if(op == "/") {
        return parseInt(num1 / num2);
    }
}

let input = "(1+(4+5+2)-3)+(6+8)";
for(const ch of input) {
    if(ch == ")") {
         while(opStk.length > 0 && opStk[opStk.length - 1] != "(") {
            let operator = opStk.pop();
           let number2 = numStk.pop();
           let number1 = numStk.pop();
           let result = ApplyOp(number1, number2, operator);
           numStk.push(result);
         }
         opStk.pop();
    }
    else if(supportedOps.indexOf(ch) != -1) {
        if(opStk.length >0 && isTopHighPrecendence(opStk[opStk.length - 1], ch)) {
           let operator = opStk.pop();
           let number2 = numStk.pop();
           let number1 = numStk.pop();
           let result = ApplyOp(number1, number2, operator);
           numStk.push(result);
        }
        opStk.push(ch);
     } else if (isNumber(ch)) {
        numStk.push(new Number(ch));
     }
}

 while(opStk.length > 0) {
            let operator = opStk.pop();
           let number2 = numStk.pop();
           let number1 = numStk.pop();
           let result = ApplyOp(number1, number2, operator);
           numStk.push(result);
         }

console.log(numStk);