// Function to count the number of days with no scheduled meetings

function countDays(days, meetings){

    // Sort meetings based on their start times in ascending order

    meetings.sort((a, b) => a[0] - b[0]);


    // Initialize the count of free days (ans) and the last occupied day (last)

    let ans = 0;

    let last = 0;


    // Iterate over each meeting

    for (const [start, end] of meetings) {

        // If there's a gap between the last occupied day and the current meeting's start day

        if (last < start) {

            // Add those free days to the answer

            ans += start - last - 1;

        }

        // Update 'last' to the farthest day occupied by meetings
        // max is needed for overlapping
        last = Math.max(last, end);

    }

  

    // Add the free days after the last meeting until the total number of days

    ans += days - last;


    // Return the total count of free days

    return ans;

}