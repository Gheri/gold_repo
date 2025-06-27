
/*
let stations = [[5,8],[7,11],[10,3],[13,7], [21,6]]
let target = 33;
let startFeul = 9
*/

/**
 * function dfs(fuel, index, stops) {
    if (fuel >= target) return stops;
    if (index >= stations.length) return Infinity;
    if (fuel < stations[index][0]) return Infinity;

    let notTake = dfs(fuel, index + 1, stops);
    let take = dfs(fuel + stations[index][1], index + 1, stops + 1);

    return Math.min(notTake, take);
}
 */

import Heap from "heap";

let maxHeap = new Heap((a, b) => b - a);

let stations = [[2, 5], [3, 1], [6, 4], [12, 6]]
let target = 15;
let startFeul = 3

let minStops = 0;

stations.push([target, 0]);

let fuelRamining = startFeul;
let previousDistanceCovered = 0;
for (const station of stations) {
    let distanceCovered = station[0] - previousDistanceCovered; // lets say you reached first position
    fuelRamining = fuelRamining - distanceCovered;

    while (fuelRamining < 0 && !maxHeap.empty()) {
        let nextFuel = maxHeap.pop();
        fuelRamining = fuelRamining + nextFuel;
        minStops++;
    }

    if (fuelRamining < 0) {
       break;
    }

    maxHeap.push(station[1]);
    previousDistanceCovered = station[0];
}

console.log(minStops);