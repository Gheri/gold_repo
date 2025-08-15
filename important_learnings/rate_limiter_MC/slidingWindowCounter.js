import { getUnixTimestampInSeconds, sleep } from "./datastructures/impUtils";
class SlidingWindowConter {
    constructor(maxNumberOfrequests, windowInSec) {
        this.maxNumberOfrequests = maxNumberOfrequests;
        this.windowInSec = windowInSec;
        this.previosWindow=null;
        this.requests = 0;
        this.previousrequests = 0;
    }

    allow() {
       let currentTime = getUnixTimestampInSeconds();
       let currentWindow = Math.floor(currentTime / this.windowInSec);
       if(currentWindow != this.previosWindow) {
        this.previosWindow = currentWindow;
        this.previousrequests = this.requests;
        this.requests = 0;
       }
       let elapsedTimeInCurrentWindow = currentTime % this.windowInSec;
       let elapsedPercentageInCurrWindow = elapsedTimeInCurrentWindow / this.windowInSec;
       let previousWindowrequestsConsidered = Math.floor((1- elapsedPercentageInCurrWindow) * this.previousrequests);
       let allowed  = (previousWindowrequestsConsidered + this.requests) < this.maxNumberOfrequests;
       if(allowed) {
        this.requests++;
       }
       return allowed;
    }
}