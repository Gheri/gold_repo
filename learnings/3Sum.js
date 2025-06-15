let N = 5
let arr = [2, 6, 6, 5, 8, 11]
let target = 14

class ValWithIndex {
    constructor(val, idx) {
        this.val = val
        this.idx = idx
    }
}

function getValueWithIndex(val, idx) {
    return new ValWithIndex(val, idx)
}

let arrayWithIndex = arr.map(getValueWithIndex);

let sortedArrayWithIndex = arrayWithIndex.sort((a, b) => a.val - b.val);

let left = 0;
let right = arr.length - 1;
let results = [];
while (left < right) {
    if (sortedArrayWithIndex[left].val + sortedArrayWithIndex[right].val == target) {
        let leftValues = [sortedArrayWithIndex[left]];
        let leftVal = sortedArrayWithIndex[left].val;
        left++;
        while (leftVal == sortedArrayWithIndex[left].val) {
             leftValues.push(sortedArrayWithIndex[left])
             left++;
        }

        let rightValues = [sortedArrayWithIndex[right]];
        let rightVal = sortedArrayWithIndex[right].val;
        right--;
        while (rightVal == sortedArrayWithIndex[right].val) {
             rightValues.push(sortedArrayWithIndex[right])
             right--;
        }

        for(const left of leftValues) {
            for(const right of rightValues) {
                results.push([left, right]);
            }
        }

    } else if (sortedArrayWithIndex[left].val + sortedArrayWithIndex[right].val < target) {
        left++;
    } else {
        right--;
    }
}

console.log(results);

