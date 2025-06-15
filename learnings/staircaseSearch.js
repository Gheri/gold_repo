let arr = [
    [1,2,3],
    [2,3,8],
    [6,9,10]
]

let target = 6;

let r = 0;
let c = 2;

while(r <=2 && c>=0) {
    if(arr[r][c] == target) {
        console.log("Found element");
        break;
    }
    if(arr[r][c] < target) {
        r++;
    } else {
        c--;
    }
}