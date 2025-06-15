import Heap from "heap";

/**
 * @param {number} n
 * @param {number[][]} meetings
 * @return {number}
 */
function mostBooked(n, meetings) {
    // Sort meetings by their start time
    meetings.sort((a, b) => a[0] - b[0]);

    // Min-heap of available room numbers
    const availableRooms = new Heap((a, b) => a - b);
    for (let i = 0; i < n; i++) {
        availableRooms.push(i);
    }

    // Min-heap of [endTime, roomNumber]
    const occupiedRooms = new Heap((a, b) => a[0] - b[0]);

    // Count of meetings handled by each room
    const roomUsage = new Array(n).fill(0);

    for (const [start, end] of meetings) {
        // Free up rooms that have completed before the current meeting's start
        while (!occupiedRooms.empty() && occupiedRooms.peek()[0] <= start) {
            const [_, room] = occupiedRooms.pop();
            availableRooms.push(room);
        }

        const duration = end - start;

        if (!availableRooms.empty()) {
            // Assign to the lowest numbered available room
            const room = availableRooms.pop();
            roomUsage[room]++;
            occupiedRooms.push([end, room]);
        } else {
            // No room is free — delay meeting to the earliest available room
            const [endTime, room] = occupiedRooms.pop();
            const newEnd = endTime + duration;
            roomUsage[room]++;
            occupiedRooms.push([newEnd, room]);
        }
    }

    // Find the room with the most meetings (choose the smallest room number in case of tie)
    let maxMeetings = 0;
    let roomWithMostMeetings = 0;

    for (let i = 0; i < n; i++) {
        if (roomUsage[i] > maxMeetings) {
            maxMeetings = roomUsage[i];
            roomWithMostMeetings = i;
        }
    }

    return roomWithMostMeetings;
}
