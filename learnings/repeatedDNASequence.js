let s = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"

let seen = new Set();
let repeated = new Set();

for(let k = 0; k < s.length - 9 ; k++) {
    let currStr = s.substring(k, k + 10);
    if(seen.has(currStr)) {
        repeated.add(currStr)
    }
    seen.add(currStr);
}

console.log(repeated);