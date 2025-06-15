let mainString = "hellotehre"
let wordList = ["the", "here", "lot"]

function getFreqMap(word) {
    let freqmap = new Map();
    for(const c of word) {
        let currCount =freqmap.get(c) || 0;
        let newCount = currCount + 1;
        freqmap.set(c, newCount);
    }
    return freqmap;
}

let freqMapOfStr = getFreqMap(mainString);

function areSamemap(m1, m2) {
    if(m1.size != m2.size) {
        return false;
    }
    for(const [c, count] of m1) {
        if(m2.get(c) != count) {
            return false;
        }
    }
    return true;
}

for (const word of wordList) {
    let freqmap = getFreqMap(word);
    let wordLen = word.length;

    for(let i = 0 ; i < mainString.length - wordLen; i++) {
        let subStr = mainString.substring(i, i + wordLen);
        let m = getFreqMap(subStr);
        if(areSamemap(m, freqmap)) {
            console.log(word);
        }
    }
    
}