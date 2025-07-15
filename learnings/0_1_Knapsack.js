let val = [30, 40, 60]
let wt = [3, 2, 5]
let capacity = 6

function recursive(ind, capacity, profit) {
    if (ind == val.length) {
        return profit;
    }

    let take = 0;

    if (capacity >= wt[ind]) {
        take = recursive(ind + 1, capacity - wt[ind], profit + val[ind]);
    }

    notTake = recursive(ind + 1, capacity, profit);

    return Math.max(take, notTake);
}

console.log(recursive(0, capacity, 0))