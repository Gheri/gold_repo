let grid = [
    ['a', 'x', 'm'],
    ['b', 'h', 'e'],
    ['c', 'd', 'r']
  ]
  
let word = "abc"

function dfs(r,c, ind) {
    if( ind == word.length) {
        return true;
    }
    if(r >= grid.length || c >= grid[0].length) {
        return false;
    }
    
    let ch = grid[r][c];
    if(ch != word[ind]) {
        return false;
    }
    return dfs(r, c+1, ind + 1) || dfs(r+1,c, ind + 1 );
}

for(let r= 0 ; r < grid.length; r++) {
    for(let c = 0 ; c < grid[0].length ; c++) {
        if(dfs(r,c, 0)) {
            console.log(r, c);
        }
    }
}