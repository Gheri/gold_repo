let val = [30,40,60]
let wt = [3,2,5]
let capacity = 6



function findItems(ind, cap) {
    if(ind == 0) {
        if(val[ind] <= cap) {
            return val[ind];
        }
    }

    let not = findItems(ind - 1, cap);

    let take = val[ind] + findItems(ind - 1, cap - val[ind])

    return (Math.max(not, take))
}

console.log(findItems(3, 6))