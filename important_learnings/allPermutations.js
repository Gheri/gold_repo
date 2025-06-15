let input = [4,5,6];
let allpermutations = [];
function dfs(arr, visited) {
    if(arr.length == input.length) {
        allpermutations.push([...arr])
    }

  for(let k = 0 ; k < input.length ; k++) {
    // for duplicates
    // if (i > 0 && input[i] === input[i - 1] && !visited[i - 1]) continue;

    if(visited[k] == false) {
        visited[k] = true;
        arr.push(input[k]); // [4],  [4,6]
        dfs(arr, visited); // [4,5], [4,5,6]
        visited[k] = false;
        arr.pop();
    }
  }
}
let vis = new Array(input.length).fill(false);
dfs([],vis);
console.log(allpermutations);