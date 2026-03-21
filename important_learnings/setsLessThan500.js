// find all positive numbers formed by cubes of two positive numbers which are less than 500
// one hint we can use precomputed cubes to take care of windows instead of checking all values

let target = 500;
let count = 0;
let set = new Set();
for(let i = 1; i < 10 ; i++) {
    for(let j = 1; j < 10; j++) {
        let a = Math.pow(i, 3);
        let b = Math.pow(j, 3);
        if(a + b < target) {
            let arr = [i,j].sort((a,b) => a-b);
            if(!set.has(arr.join("->"))) {
                count = count + 1;
                set.add(arr.join("->"))
            }
        }
    }
}

console.log(set);