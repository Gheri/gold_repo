import { create2dArray } from "./datastructures/impUtils.js"

let prices = [7, 1, 5, 3, 6, 4]
let dp = create2dArray(prices.length + 1, 2, -1)

dp[prices.length][0] = 0;
dp[prices.length][1] = 0;

for (let i = prices.length - 1; i >= 0; i--) {
    for (let buy = 0; buy <= 1; buy++) {
        let profit = 0;
        if (buy == 1) {
            profit = Math.max(-prices[i] + dp[i + 1][0], dp[i + 1][1])
        } else {
            profit = Math.max(prices[i] + dp[i + 1][1], dp[i + 1][0])
        }
        dp[i][buy] = profit
    }
}

console.log(dp[0][1])

function f(i, buy) {
    if (i == prices.length) {
        return 0;
    }
    if (dp[i][buy] != -1) {
        return dp[i][buy];
    }
    let profit = 0;
    if (buy == 1) {
        profit = Math.max(-prices[i] + f(i + 1, 0), f(i + 1, 1))
    } else {
        profit = Math.max(prices[i] + f(i + 1, 1), f(i + 1, 0))
    }
    dp[i][buy] = profit;
    return profit;
}

console.log(f(0, 1))