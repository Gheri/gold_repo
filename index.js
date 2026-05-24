// The elevator will first process UP requests where request floor is greater than current floor and then process Down requests where request floor is lower than current floor
// https://tedweishiwang.github.io/journal/object-oriented-design-elevator.html

/** Lexicographic compare for [a0,a1] vs [b0,b1] (matches Python tuple heap ordering). */
function heapCompare(a, b) {
  if (a[0] < b[0]) return -1;
  if (a[0] > b[0]) return 1;
  if (a[1] < b[1]) return -1;
  if (a[1] > b[1]) return 1;
  return 0;
}

function heappush(heap, item) {
  heap.push(item);
  let i = heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heapCompare(heap[parent], item) <= 0) break;
    heap[i] = heap[parent];
    i = parent;
  }
  heap[i] = item;
}

function heappop(heap) {
  if (heap.length === 0) return undefined;
  const result = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return result;
  heap[0] = last;
  let i = 0;
  for (;;) {
    let smallest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < heap.length && heapCompare(heap[left], heap[smallest]) < 0) {
      smallest = left;
    }
    if (right < heap.length && heapCompare(heap[right], heap[smallest]) < 0) {
      smallest = right;
    }
    if (smallest === i) break;
    [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
    i = smallest;
  }
  return result;
}

const Direction = Object.freeze({
  up: "UP",
  down: "DOWN",
  idle: "IDLE",
});

const RequestType = Object.freeze({
  external: "EXTERNAL",
  internal: "INTERNAL",
});

class Request {
  constructor(origin, target, typeR, direction) {
    this.target = target;
    this.typeRequest = typeR;
    this.origin = origin;
    this.direction = direction;
  }
}

class Button {
  constructor(floor) {
    this.floor = floor;
  }
}

class Elevator {
  constructor(currentFloor) {
    this.direction = Direction.idle;
    this.currentFloor = currentFloor;
    this.upStops = [];
    this.downStops = [];
  }

  sendUpRequest(upRequest) {
    if (upRequest.typeRequest === RequestType.external) {
      heappush(this.upStops, [upRequest.origin, upRequest.origin]);
    }
    heappush(this.upStops, [upRequest.target, upRequest.origin]);
  }

  sendDownRequest(downRequest) {
    if (downRequest.typeRequest === RequestType.external) {
      heappush(this.downStops, [-downRequest.origin, downRequest.origin]);
    }
    heappush(this.downStops, [-downRequest.target, downRequest.origin]);
  }

  run() {
    while (this.upStops.length > 0 || this.downStops.length > 0) {
      this.processRequests();
    }
  }

  processRequests() {
    if (this.direction === Direction.up || this.direction === Direction.idle) {
      this.processUpRequests();
      this.processDownRequests();
    } else {
      this.processDownRequests();
      this.processUpRequests();
    }
  }

  processUpRequests() {
    while (this.upStops.length > 0) {
      const [target, origin] = heappop(this.upStops);
      this.currentFloor = target;
      if (target === origin) {
        console.log(`Stopping at floor ${target} to pick up people`);
      } else {
        console.log(`stopping at floor ${target} to let people out`);
      }
    }
    if (this.downStops.length > 0) {
      this.direction = Direction.down;
    } else {
      this.direction = Direction.idle;
    }
  }

  processDownRequests() {
    while (this.downStops.length > 0) {
      const [target, origin] = heappop(this.downStops);
      this.currentFloor = target;
      if (Math.abs(target) === origin) {
        console.log(`Stopping at floor ${Math.abs(target)} to pick up people`);
      } else {
        console.log(`stopping at floor ${Math.abs(target)} to let people out`);
      }
    }
    if (this.upStops.length > 0) {
      this.direction = Direction.up;
    } else {
      this.direction = Direction.idle;
    }
  }
}

const elevator = new Elevator(0);
const upRequest1 = new Request(
  elevator.currentFloor,
  5,
  RequestType.internal,
  Direction.up
);
const upRequest2 = new Request(
  elevator.currentFloor,
  3,
  RequestType.internal,
  Direction.up
);

const downRequest1 = new Request(
  elevator.currentFloor,
  1,
  RequestType.internal,
  Direction.down
);
const downRequest2 = new Request(
  elevator.currentFloor,
  2,
  RequestType.internal,
  Direction.down
);

const upRequest3 = new Request(4, 8, RequestType.external, Direction.up);
const downRequest3 = new Request(6, 3, RequestType.external, Direction.down);

elevator.sendUpRequest(upRequest1);
elevator.sendUpRequest(upRequest2);

elevator.sendDownRequest(downRequest1);
elevator.sendDownRequest(downRequest2);

elevator.sendUpRequest(upRequest3);
elevator.sendDownRequest(downRequest3);

elevator.run();
