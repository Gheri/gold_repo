let board = [
    ['A', 'B', 'C', 'E'],
    ['S', 'F', 'C', 'S'],
    ['A', 'D', 'E', 'E']
]

let word = "SEE"
let found = false;
for(let i = 0 ; i < board.length && !found; i++) {
    for(let j = 0 ; j < board[i].length && !found; j++) {
        if(dfs(i, j , 0)) {
            console.log("Word Found !!!!");
            found = true;
            break;
        }
    }
}


function dfs(i, j , k) {
    try{
 console.log(`visiting ${i} , ${j} , ${k}`)
    if(k === word.length) {
        return true;
    }
    
    if( i < 0 || j < 0) {
        return false;
    }
    if( i >= board.length || j >= board[0].length) {
        return false;
    }

    if(board[i][j] == '00') {
        return false;
    }
    if(board[i][j] !== word[k]) {
        return false;
    }
    let org = board[i][j];
    board[i][j] = '00';

    let right = dfs(i + 1, j , k + 1)
    let down = dfs(i, j + 1 , k + 1)
    let left = dfs(i, j - 1 , k + 1)
    let up = dfs(i - 1, j , k + 1)
    
    board[i][j] = org;

    return right || down || left || up;
    }
    catch(err) {
        console.log(err);
       
    }
   
}