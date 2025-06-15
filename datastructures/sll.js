export class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

export class LinkedList {
    constructor() {
        this.head = null;
    }

    // Append a Node to the end
    append(node) {
        if (!(node instanceof Node)) {
            throw new Error("Expected a Node instance");
        }

        if (!this.head) {
            this.head = node;
            return;
        }

        let current = this.head;
        while (current.next) {
            current = current.next;
        }

        current.next = node;
    }

    // Prepend a Node to the start
    prepend(node) {
        if (!(node instanceof Node)) {
            throw new Error("Expected a Node instance");
        }

        node.next = this.head;
        this.head = node;
    }

    // Insert newNode after a given node
    insertAfter(prevNode, newNode) {
        if (!(prevNode instanceof Node && newNode instanceof Node)) {
            throw new Error("Expected Node instances");
        }

        newNode.next = prevNode.next;
        prevNode.next = newNode;
    }

    // Delete a node (by reference)
    delete(nodeToDelete) {
        if (!(nodeToDelete instanceof Node)) {
            throw new Error("Expected a Node instance");
        }

        if (this.head === nodeToDelete) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;
        while (current && current.next !== nodeToDelete) {
            current = current.next;
        }

        if (current && current.next === nodeToDelete) {
            current.next = nodeToDelete.next;
        }
    }

    // Print the list
    print() {
        let current = this.head;
        let output = '';
        while (current) {
            output += current.value + ' -> ';
            current = current.next;
        }
        console.log(output + 'null');
    }
}


