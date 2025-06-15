class Node {
    constructor(data, next = null) {
      this.data = data;
      this.next = next;
    }
  }

  // Function to print the linked list
  function printLinkedList(head) {
    let temp = head;
    while (temp !== null) {
      process.stdout.write(temp.data + ' ');
      temp = temp.next;
    }
    console.log();
  }
  
  // Create a linked list with
  // values 1, 3, 2, and 4
  const head = new Node(1);
  head.next = new Node(2);
  head.next.next = new Node(3);
  head.next.next.next = new Node(4);
  head.next.next.next.next = new Node(5);
  head.next.next.next.next.next = new Node(6);
  
  // Print the original linked list
  process.stdout.write('Original Linked List: ');
  printLinkedList(head);

  function reverse(node, k) {
    let last = node;
    let prev = null;
    let curr = node;
    let ahead = null;
    let j = 0;
    while(j < k && curr) {
        ahead = curr.next;
        curr.next = prev;
        prev = curr;
        curr = ahead;
        j++;
    }
    return [prev, last, curr];
  }

  let cnt = 0;
  let lastOfPreviousGroup = null;
  let startOfGroup = head;
  let newH = null;
  while(cnt < 2) {
    let [first, last, ahead] = reverse(startOfGroup, 3);
    if(lastOfPreviousGroup) {
        lastOfPreviousGroup.next = first;
    } else {
        newH = first;
    }
    lastOfPreviousGroup = last;
    startOfGroup = ahead;
    cnt++;
  }

  printLinkedList(newH);



function reverse(start, end){

    let current = start;

    let prev = end.next;

    // Iteratively reverse nodes until the end is reached

    while (prev !== end) {

        let temp = current.next;

        current.next = prev;

        prev = current;

        current = temp;

    }

    return [end, start];

}


/**

 * Reverses nodes in k-group.

 * @param head - The head of the linked list.

 * @param k - The size of the group to reverse nodes within.

 * @returns The head of the modified linked list after k-group reversals.

 */

function reverseKGroup(head, k) {

    let dummyNode = { val: 0, next: head }; // Dummy node to simplify edge cases

    let predecessor = dummyNode;


    while (head !== null) {

        let tail = predecessor;


        // Find the k-th node from the head or end if there are less than k nodes left

        for (let i = 0; i < k; ++i) {

            tail = tail.next;

            if (tail == null) {

                return dummyNode.next;

            }

        }


        let nextGroupHead = tail.next;

        // Reverse the current group of k nodes

        [head, tail] = reverse(head, tail);


        // Connect the reversed group with the rest of the list

        predecessor.next = head;

        tail.next = nextGroupHead;


        // Move the pointers to the next group of nodes

        predecessor = tail;

        head = nextGroupHead;

    }


    return dummyNode.next; // Return the new head of the list

}