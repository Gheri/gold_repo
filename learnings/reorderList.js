// Function to reorder a linked list in-place such that the nodes are in a specific order

function reorderList(head){

    let slowPointer = head; // This will be used to find the middle of the list

    let fastPointer = head; // This will go twice as fast to find the end quickly


    // First, split the list into two halves. The slowPointer will end up at the midpoint

    while (fastPointer != null && fastPointer.next != null) {

        slowPointer = slowPointer.next;

        fastPointer = fastPointer.next.next;

    }


    // Reverse the second half of the list using the standard three-pointer approach

    let nextNode = slowPointer.next;

    slowPointer.next = null; // This null will be the new end of the first half

    while (nextNode != null) {

        [nextNode.next, slowPointer, nextNode] = [slowPointer, nextNode, nextNode.next]; // Reverse the pointers in the second half

    }


    // Now merge the two halves, weaving them together one by one

    let leftPointer = head; // This will traverse the first half

    let rightPointer = slowPointer; // This will traverse the reversed second half


    // Weaving the two halves together

    while (rightPointer.next != null) {

        let leftNext = leftPointer.next; // Store the next node in first half

        leftPointer.next = rightPointer; // Link the first node from second half

        rightPointer = rightPointer.next; // Move to the next node in second half

        leftPointer.next.next = leftNext; // Connect the next node from first half

        leftPointer = leftPointer.next.next; // Move to the next node in merged list

    }

}