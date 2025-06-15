let str="this is an amazing program"
let output = "program amazing an is this"

let arrayOfStrings = str.trim().split(" ");

let asnwer = ""

for (let k = arrayOfStrings.length - 1; k>=0; k--) {
    if(!asnwer) {
        asnwer = asnwer + arrayOfStrings[k];
    } else {
        asnwer = asnwer + " " + arrayOfStrings[k];
    }
}
str="this is an amazing program"
let asnwer2 = "";
let word = "";
for(let i = 0; i<str.length; i++) {
    let ch = str[i];
    if(ch == " ") {
        asnwer2 = asnwer2 == "" ? word : word + " " + asnwer2
        word = ""
    } else {
        word +=ch
    }
}
asnwer2 = asnwer2 == "" ? word : word + " " + asnwer2
console.log(asnwer2);