function circularArrayLoop(nums) {
    const n = nums.length;

    const nextIndex = (i) => {
        const jump = nums[i];
        const next = (i + jump) % n;
        return next >= 0 ? next : next + n; // wrap negative indices
    };

    for (let i = 0; i < n; i++) {
        let slow = i, fast = i;

        // direction of movement: true if positive
        const direction = nums[i] > 0;

        while (true) {
            // move slow by one step
            const nextSlow = nextIndex(slow);
            // move fast by two steps
            const nextFast = nextIndex(fast);
            const nextFast2 = nextIndex(nextFast);

            // if direction changes or self-loop, break
            if (
                (nums[nextSlow] > 0) !== direction ||
                (nums[nextFast] > 0) !== direction ||
                (nums[nextFast2] > 0) !== direction ||
                nextSlow === slow || nextFast === fast || nextFast2 === nextFast
            ) {
                break;
            }

            slow = nextSlow;
            fast = nextFast2;

            if (slow === fast) {
                return true;
            }
        }
    }

    return false;
}
