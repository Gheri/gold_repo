let input = [4,5,6];

let allSets = [];

function traverse(arr, i) { // [4], 1 // [4,5] , 2
     if( i > input.length - 1) {
        return;
     }

     for(let j = i; j < input.length ; j++) {
        if(input[j] == input[i] && i !=j) {
            continue;
        }
        let clonedArray = [...arr];
        clonedArray.push(input[j]); // [4], [5], [6] // [4,5] // [4,5,6]
        allSets.push(clonedArray); // [4], [4,5], [4,5,6]
        traverse(clonedArray, j+1);
     }
}

traverse([], 0)

/**
 * let input = [1, 2, 2];
input.sort((a, b) => a - b); // Step 1: sort to group duplicates

let allSubsets = [];

function dfs(path, start) {
    allSubsets.push([...path]); // add current subset

    for (let i = start; i < input.length; i++) {
        // Step 2: skip duplicate elements
        if (i > start && input[i] === input[i - 1]) continue;

        path.push(input[i]);
        dfs(path, i + 1); // move to next element
        path.pop();       // backtrack
    }
}

dfs([], 0);
console.log(allSubsets);

 */

console.log(allSets);


/**
 * function traverse(arr, start) {
    for(let j = start; j < input.length; j++) {
        arr.push(input[j]);
        allSets.push([...arr]);
        traverse(arr, j + 1);
        arr.pop();
    }
}
 */