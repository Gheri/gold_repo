import { getUnixTimestampInSeconds, sleep } from "../../datastructures/impUtils.js"
class FixedWindow {
    constructor(maxRequests, windowSizeInSeconds) {
        this.maxRequests = maxRequests;
        this.windowSizeInSeconds = windowSizeInSeconds;
        this.requests = 0;
        this.lastWindow = Math.floor(getUnixTimestampInSeconds() / this.windowSizeInSeconds);
    }

    allow() {
        let currentTime = getUnixTimestampInSeconds();
        let currentWindow = Math.floor(currentTime / this.windowSizeInSeconds);
        
        if(currentWindow != this.lastWindow) {
            this.lastWindow = currentWindow;
            this.requests = 0;
        }

        let allowed = (this.requests + 1) <= this.maxRequests;

        if(allowed) {
            this.requests++;
        }

        let log = {currentWindow, lastWindow: this.lastWindow, requests: this.requests, allowed, currentTime}
        console.log(log);

        return allowed;
    }
}

let rateLimiter = new FixedWindow(3, 1);
rateLimiter.allow(); // T
rateLimiter.allow(); // T
rateLimiter.allow(); // T

rateLimiter.allow(); // F
rateLimiter.allow(); // F

await sleep(5000);

rateLimiter.allow(); // T
rateLimiter.allow(); // T
rateLimiter.allow(); // T

rateLimiter.allow(); // F
rateLimiter.allow(); // F