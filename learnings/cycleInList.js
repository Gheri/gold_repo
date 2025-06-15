import { LinkedList, Node } from "../datastructures/sll.js";
import {Node, LinkedList} from "./datastructures/sll.js";


// Example usage:
const list = new LinkedList();

const node1 = new Node(5);
const node2 = new Node(10);
const node3 = new Node(15);
const node4 = new Node(20);

list.append(node1);
list.append(node2);
list.insertAfter(node1, node3); // Insert node3 after node1
list.append(node4);
// list.print();  // 5 -> 15 -> 10 -> 20 -> null

// list.delete(node3);
// list.print();  // 5 -> 10 -> 20 -> null

let current = list.head;
let slow = current;
let fast = current.next;

while(fast && fast.next && fast !== slow) {
   slow = slow.next;
   fast = fast.next.next
}

if( fast === slow) {
    console.log("this is cycle");
}

// Function to detect a loop in a linked list
// using the Tortoise and Hare Algorithm
function detectCycle(head) {
    // Initialize two pointers, slow and fast,
    // to the head of the linked list
    let slow = head;
    let fast = head;

    // Step 2: Traverse the linked list
    // with the slow and fast pointers
    while (fast !== null && fast.next !== null) {
        // Move slow one step
        slow = slow.next;
        // Move fast two steps
        fast = fast.next.next;

        // Check if slow and fast pointers meet
        if (slow === fast) {
            return true;  // Loop detected
        }
    }

    // If fast reaches the end of the list, there is no loop
    return false;
}

// Function to find the middle
// node of a linked list
function findMiddle(head) {
    // Initialize the slow pointer to the head.
    let slow = head;   
    // Initialize the fast pointer to the head.
    let fast = head;   

    // Traverse the linked list using
    // the Tortoise and Hare algorithm.
    while (fast && fast.next && slow) {
        
         // Move fast two steps.
        fast = fast.next.next; 
        
        // Move slow one step.
        slow = slow.next;       
    }

    // Return the slow pointer,
    // which is now at the middle node.
    return slow;  
}