

class Node {
    constructor(data, next = null) {
      this.data = data;
      this.next = next;
    }
  }
  
  // Function to reverse a singly
  // linked list using a recursion
  function reverseLinkedList(head) {
      // Base case:
      // If the linked list is empty or has only one node,
      // return the head as it is already reversed.
      if (head === null || head.next === null) {
          return head;
      }
      
      // Recursive step:
      // Reverse the linked list starting
      // from the second node (head.next).
      var newHead = reverseLinkedList(head.next);
      
      // Save a reference to the node following
      // the current 'head' node.
      var front = head.next;
      
      // Make the 'front' node point to the current
      // 'head' node in the reversed order.
      front.next = head;
      
      // Break the link from the current 'head' node
      // to the 'front' node to avoid cycles.
      head.next = null;
      
      // Return the 'newHead,' which is the new
      // head of the reversed linked list.
      return newHead;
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
  head.next = new Node(3);
  head.next.next = new Node(2);
  head.next.next.next = new Node(4);
  
  // Print the original linked list
  process.stdout.write('Original Linked List: ');
  printLinkedList(head);
  
  // Reverse the linked list
  reverseLinkedList(head);
  
  // Print the reversed linked list
  process.stdout.write('Reversed Linked List: ');
  printLinkedList(head);
  
  
  class Node{
    constructor(data, next) {
        this.data = data;
        this.next = next;
    }
}

let head = new Node(1);
head.next = new Node(3);
head.next.next = new Node(2);
head.next.next.next = new Node(4);

function print() {
    let curr = head;
    while( curr != null) {
        console.log(curr.data + " ");
        curr = curr.next;
    }
}

print();

let prev = null;
let current = head;
let ahead = head.next;

while(ahead != null) {
    current.next = prev;
    prev = current;
    current = ahead;
    ahead = ahead.next;
}

current.next = prev;
head = current;

print();  