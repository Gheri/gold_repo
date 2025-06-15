function instantRunoffVote(ballots) {
    const totalVotes = ballots.length;
    const isMajority = (count) => count > totalVotes / 2;

    // Build initial list of candidates
    let activeCandidates = new Set();
    for (const ballot of ballots) {
        for (const candidate of ballot) {
            activeCandidates.add(candidate);
        }
    }

    while (true) {
        // Count first-choice votes only
        let voteCount = {};
        for (const candidate of activeCandidates) {
            voteCount[candidate] = 0;
        }

        for (const ballot of ballots) {
            for (const choice of ballot) {
                if (activeCandidates.has(choice)) {
                    voteCount[choice]++;
                    break;
                }
            }
        }

        // Check for a winner
        for (const [candidate, count] of Object.entries(voteCount)) {
            if (isMajority(count)) {
                return candidate;
            }
        }

        // Find the candidate(s) with the fewest votes
        let minVotes = Math.min(...Object.values(voteCount));
        let toEliminate = [];

        for (const [candidate, count] of Object.entries(voteCount)) {
            if (count === minVotes) {
                toEliminate.push(candidate);
            }
        }

        // Tie: all remaining have same vote count
        if (toEliminate.length === activeCandidates.size) {
            return Array.from(activeCandidates).sort(); // or return a tie list
        }

        // Remove eliminated candidate(s)
        for (const candidate of toEliminate) {
            activeCandidates.delete(candidate);
        }
    }
}

let ballots = [
    ["Shivani", "Gheri", "Dinesh"],
    ["Dinesh", "Shivani", "Gheri"],
    ["Gheri", "Dinesh", "Shivani"],
    ["Dinesh", "Gheri", "Shivani"],
];

console.log(instantRunoffVote(ballots))
