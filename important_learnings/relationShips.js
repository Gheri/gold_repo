function getRootAndNodesWithThreeParents(relationships) {
    let childCount = new Map();
    let allNodes = new Set();

    // Step 1: count parents + track all nodes
    for (const [parent, child] of relationships) {
        childCount.set(child, (childCount.get(child) || 0) + 1);

        allNodes.add(parent);
        allNodes.add(child);
    }

    let nodesWithThreeParents = [];
    let roots = [];

    // Step 2: classify nodes
    for (const node of allNodes) {
        let count = childCount.get(node) || 0;

        if (count === 3) {
            nodesWithThreeParents.push(node);
        }

        if (count === 0) {
            roots.push(node);
        }
    }

    return [nodesWithThreeParents, roots];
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
]);