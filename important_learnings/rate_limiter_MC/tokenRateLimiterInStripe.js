import { getUnixTimestampInSeconds, sleep } from "./datastructures/impUtils.js"
/**
 * Allow the numbers of request for sigven 1 RPS
 * Approximation is fine 
 * Queue
 * Single machine in memory, fail open 
 * unifirom cost
 * 
 */

class TokenRateLimiter {
    constructor(maxCapacity, fillRateInSec) {
        this.maxCapacity = maxCapacity; //5
        this.fillRateInSec = fillRateInSec; // 1
        this.availableTokens = maxCapacity;// 5
        this.lastUpdatedTime = getUnixTimestampInSeconds();
    }

    allow(requestedTokens = 1) {
        let timeElapsedInSeconds = getUnixTimestampInSeconds() - this.lastUpdatedTime;
        let newTokensToBeFilled = timeElapsedInSeconds * this.fillRateInSec;
        this.availableTokens = Math.min(this.maxCapacity, this.availableTokens + newTokensToBeFilled);
        this.lastUpdatedTime = getUnixTimestampInSeconds();
        let allowed = this.availableTokens >= requestedTokens
        if(allowed) {
            this.availableTokens -= requestedTokens;
        }
        console.log(`New Tokens have been added. Tokens = ${newTokensToBeFilled}, 
            timeElapsedInSec = ${timeElapsedInSeconds}, 
            New Tokens Now = ${this.availableTokens}, request Allowed = ${allowed}`);
       
        return allowed;
    }
}

let rateLimiter = new TokenRateLimiter(5, 1);
rateLimiter.allow(1); // T
rateLimiter.allow(2); // T
rateLimiter.allow(2); // T

rateLimiter.allow(2); // F
rateLimiter.allow(2); // F

await sleep(2000);

rateLimiter.allow(2); // T
rateLimiter.allow(2); // F

