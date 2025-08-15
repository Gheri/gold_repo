class SlidingWindow {
    constructor(maxRequests, windowSizeInSec) {
        this.maxRequests = maxRequests;
        this.windowSizeInSec = windowSizeInSec;
        this.timestamps = []; // acts as a queue
    }

    allow() {
        const currentTime = getUnixTimestampInSeconds();
        const boundary = currentTime - this.windowSizeInSec;

        // Evict old timestamps from the front
        while (this.timestamps.length && this.timestamps[0] <= boundary) {
            this.timestamps.shift();
        }

        const allowed = this.timestamps.length < this.maxRequests;
        if (allowed) {
            this.timestamps.push(currentTime);
        }

        console.log({
            currentRequests: this.timestamps.length,
            allowed,
            boundary,
            currentTime
        });

        return allowed;
    }
}
