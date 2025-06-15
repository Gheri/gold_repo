/******
/***
 * // Define the prefix sum array as a global variable.

let prefixSums: number[] = [];


/**

 * Initializes the prefix sums array using the input weights.

 * @param {number[]} weights - The list of weights, which corresponds to probabilities indirectly.

 */

function initialize(weights) {

    const n = weights.length;

    prefixSums = new Array(n + 1).fill(0);

    for (let i = 0; i < n; ++i) {

        prefixSums[i + 1] = prefixSums[i] + weights[i];

    }

}


/**

 * Picks an index randomly based on the weights initialized.

 * The random pick is done using a binary search to find the interval

 * that the random number falls into considering the prefix sums as intervals.

 * 

 */

function pickIndex()  {

    const n = prefixSums.length;

    const randomNum = 1 + Math.floor(Math.random() * prefixSums[n - 1]);

    let left = 1;

    let right = n - 1;


    // Binary search to find the smallest index such that prefixSums[index] >= randomNum

    while (left < right) {

        const mid = Math.floor((left + right) / 2);

        if (prefixSums[mid] >= randomNum) {

            right = mid;

        } else {

            left = mid + 1;

        }

    }

    // left - 1 because the prefixSums array starts from 1 to n and we need to return 0 to n-1

    return left - 1;

}


// Example usage:

// initialize([10, 20, 15]); // Initializes the weights

// console.log(pickIndex()); // Logs an index, where the probability correlates with weight.
