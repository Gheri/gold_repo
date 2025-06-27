
import Heap from "heap";

let costs = [[10, 20], [400, 50], [30, 100], [30, 20]];
let N = costs.length / 2;

let maxheap = new Heap((a,b) => b.savings - a.savings);

for(const cost of costs) {
    let savingIfAOverB = cost[1] - cost[0]; // [10, -350, 70, -10]
    maxheap.push({savings: savingIfAOverB, aCost: cost[0], bCost: cost[1]});
}

let i = 0;
let bCosts = 0;
let aCosts = 0;
while(!maxheap.empty()) {
    if(i < N) {
      aCosts += maxheap.pop().aCost;
    }else {
        bCosts += maxheap.pop().bCost;
    }
    i++;
}

console.log(aCosts + bCosts);


/*
function dfs(index, aCount, bCount, costSoFar) {
    if (aCount > N || bCount > N) return Infinity;
    if (index === costs.length) {
        return aCount === N && bCount === N ? costSoFar : Infinity;
    }

    let sendToA = dfs(index + 1, aCount + 1, bCount, costSoFar + costs[index][0]);
    let sendToB = dfs(index + 1, aCount, bCount + 1, costSoFar + costs[index][1]);

    return Math.min(sendToA, sendToB);
}

let min = dfs(0, 0, 0, 0);
console.log(min); // ✅ Should print 110
*/

