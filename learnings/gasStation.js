function canCompleteCircuitBruteForce(gas, cost) {
    const n = gas.length;

    for (let start = 0; start < n; start++) {
        let tank = 0;
        let completed = true;

        for (let i = 0; i < n; i++) {
            let idx = (start + i) % n;
            tank += gas[idx] - cost[idx];
            if (tank < 0) {
                completed = false;
                break;
            }
        }

        if (completed) return start;
    }

    return -1;
}


function canCompleteCircuit(gas, cost) {
    let totalGas = 0;
    let totalCost = 0;
    let tank = 0;
    let start = 0;

    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];

        tank += gas[i] - cost[i];

        // if tank goes negative, can't reach i+1 from current start
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }

    return totalGas >= totalCost ? start : -1;
}
