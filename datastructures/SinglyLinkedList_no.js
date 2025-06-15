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

    // Add to the end
    append(newNode) {

        if (!this.head) {
            this.head = newNode;
            return;
        }

        let current = this.head;
        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
    }

    // Add to the beginning
    prepend(newNode) {
        newNode.next = this.head;
        this.head = newNode;
    }

    // Insert after a specific value
    insertAfterWithExisting(current, existingNode) {
        if (current) {
            current.next = existingNode;
        } else {
            console.log(`Value ${prevValue} not found in the list.`);
        }
    }

    // Insert after a specific value
    insertAfter(current, newNode) {
        if (current) {
            newNode.next = current.next;
            current.next = newNode;
        } else {
            console.log(`Value ${prevValue} not found in the list.`);
        }
    }

    // Delete a node with a specific value
    delete(node) {
        if (!this.head) return;

        if (this.head === node) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;
        let previous = null;
        while (current && current !== node) {
            previous = current;
            current = current.next;
        }

        previous.next = current.next;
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

