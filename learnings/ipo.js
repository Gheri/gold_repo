import Heap from "heap";

let n = 4;
let k = 2;
let c = 1;


let capitals = [1,2,2,3];
let profits = [2,4,6,8];
let distinctProjects = 0;
let projectsWithGivenCapital = new Heap((a,b) => a[0] - b[0]);
let projectsWithGivenProfit = new Heap((a,b) => b[1] - a[1]);
for(let i = 0 ; i < capitals.length ; i++) {
        projectsWithGivenCapital.push([capitals[i], profits[i]]);
}

while(distinctProjects < k) {
    while(projectsWithGivenCapital.size() > 0 && projectsWithGivenCapital.peek()[0] <= c) {
          let ele = projectsWithGivenCapital.pop();
          projectsWithGivenProfit.push(ele);
    }
    
    if(projectsWithGivenProfit.size() == 0) {
        break;
    }

    c = c + projectsWithGivenProfit.pop()[1];
    distinctProjects++;
}

console.log(c)


