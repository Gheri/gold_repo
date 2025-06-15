
function getRootAndNodesWithThreeParents(relationShips) {
    let childMap = new Map();
    let results1 = [];
    let results2 = [];
    for(const relationShip of relationShips) {
     let parent = relationShip[0];
     let child = relationShip[1];
     let currentparentCount  = childMap.get(child) || 0;
     childMap.set(child, currentparentCount + 1);
    }
 
    for(const relationShip of relationShips) {
     let parent = relationShip[0];
     if(!childMap.has(parent)) {
          results2.push(parent);
     }
    }
 
    for(const [node, count] of childMap) {
     if(count == 3) {
          results1.push(node);
     }
    }
 
    return [results1, results2]
 }
 
 
 
 
 
 
 getRootAndNodesWithThreeParents([
     [1, 3],
     [2, 3],
     [3, 6],
     [5, 6],
     [6, 7],
     [4, 5],
     [2, 5],
     [7, 8],
     [9, 8],
     [10, 8]
   ])