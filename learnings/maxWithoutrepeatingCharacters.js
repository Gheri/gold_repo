let str = "pwwkew";

let l = 0;
let r = 0;
let maxLen = -Infinity;
let set = new Set();
while (r < str.length) {
    // while we have duplicates
    while (l<r && set.has(str[r])) {
        set.delete(str[l])
        l++;
    }
    set.add(str[r]); //  w
    maxLen = Math.max(maxLen , r-l+1); // 2
    r++;
}

console.log(maxLen);