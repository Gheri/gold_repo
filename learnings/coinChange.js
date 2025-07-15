let coins = [1, 3, 4, 5];
let total = 7;

// Create a DP array where dp[i] means minimum coins needed to make sum i
let dp = new Array(total + 1).fill(Infinity);

// Base case: 0 coins to make total = 0
dp[0] = 0;

for (let amount = 1; amount <= total; amount++) {
    for (let coin of coins) {
        if (amount - coin >= 0) {
            dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
        }
    }
}

console.log(dp[total] === Infinity ? -1 : dp[total]);

/**
 * let coins = [1, 3, 4, 5];
let total = 7;
let iteration = 1;
function recursive(ind, total) {
    console.log("Picking index " + ind + " iteration is " + (iteration++));
    if (total == 0) {
        return 0;
    }
    if (total < 0) {
        return Infinity;
    }
    let min = Infinity;
    for (let i = 0; i < coins.length; i++) {
        let newMin = recursive(i, total - coins[i])
        if (newMin != Infinity) {
            min = Math.min(min, newMin + 1);
        }

    }

    return min;
}

console.log(recursive(0, total, 0));
 */
