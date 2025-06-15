let str1 = "geeksforgeeks";
let str2 = "eksrg";
let windowSize = Infinity;
let window = ""
function getSize(startIndex) {
    if (str1[startIndex] != str2[0]) {
        return null;
    }
    let k = 0;
    for (let j = startIndex; j < (str1.length); j++) {
        if(str1[j] == str2[k]) {
            k++;
        }
        if(k === str2.length) {
            return str1.substring(startIndex, j+1);
        }
    }
    return null;
}
for (let i = 0; i < str1.length; i++) {
    let wSize = getSize(i);
    if (wSize && wSize.length < windowSize) {
        windowSize = wSize.length;
        window = wSize
    }
}

console.log(window)

// Optimized

function minWindowSubsequence(S, T) {
    let minLen = Infinity;
    let start = -1;

    let sLen = S.length, tLen = T.length;

    for (let i = 0; i < sLen; i++) {
        if (S[i] !== T[0]) continue;

        let sIdx = i;
        let tIdx = 0;

        // Forward scan to see if T is a subsequence from sIdx
        while (sIdx < sLen) {
            if (S[sIdx] === T[tIdx]) {
                tIdx++;
            }
            if (tIdx === tLen) break;
            sIdx++;
        }

        // If T wasn't fully matched, break
        if (tIdx < tLen) break;

        // Backtrack to find minimal window
        let end = sIdx;
        tIdx = tLen - 1;
        while (sIdx >= i) {
            if (S[sIdx] === T[tIdx]) {
                tIdx--;
            }
            if (tIdx < 0) break;
            sIdx--;
        }

        // Update minimum window
        let windowLen = end - sIdx;
        if (windowLen < minLen) {
            minLen = windowLen;
            start = sIdx + 1;
        }
    }

    return start === -1 ? "" : S.substring(start, start + minLen);
}
