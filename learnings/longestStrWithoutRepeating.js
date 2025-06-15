let str = "pwwkew";

let l = 0;
let r = 0;
let maxLen = -Infinity;
let set = new Set();
while (r < str.length) {
    // while we have duplicates
    while (set.has(str[r])) {
        l++;
        set.delete(str[l])
    }
    set.add(str[r]); //  w
    r++;
    maxLen = Math.max(maxLen , r-l+1); // 2
}

console.log(maxLen);