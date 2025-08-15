import { DoublyLinkedList, Node } from "./datastructures/dll.js";

class NodeWithkeys {
    constructor(frequncy) {
        this.mp = new Map();
        this.freq = frequncy
    }

    getMap() {
        return this.mp;
    }

    getValue(key) {
        return this.mp.get(key);
    }

    putValue(key, value) {
        this.mp.set(key, value);
    }

    deleteValue(key) {
        this.mp.delete(key);
    }

    size() {
        return this.mp.size;
    }

    deleteFirst() {
        let firstkey = [...this.mp.keys()][0];
        this.deleteValue(firstkey);
        return firstkey;
    }

    toString() {
        console.log(this.freq)
        console.log(this.mp);
    }
}

class LFUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.ddl = new DoublyLinkedList()
        this.map = new Map(); // key vs freq nodes
    }

    get(key) {
        let node = this.map.get(key);
        if (!node) {
            throw new Error("key Not Found");
        }

        if (!node.next || node.next.freq != node.freq + 1) {
            // add new Node after the current node
            this.ddl.insertAfter(node, new NodeWithkeys(node.freq + 1));
        }
        let value = node.getValue(key);
        node.next.putValue(key, value);
        this.map.set(key, node.next);

        node.deleteValue(key);

        if (node.size() == 0) {
            this.ddl.remove(node);
        }

        return value;
    }

    put(key, value) {
        let node = this.map.get(key);
        if (node) {
            node.putValue(key, value);
            return this.get(key);
        }

        if (this.map.size == this.capacity) {
            let head = this.ddl.getHead();
            let key = head.deleteFirst();
            this.map.delete(key);
            if (head.size() == 0) {
                this.ddl.remove(head);
            }

            console.log("Evicted.... " + key);
        }

        if (this.ddl.size == 0 || this.ddl.getHead().freq != 1) {
            let newNode = new NodeWithkeys(1);
            this.ddl.insertFromFront(newNode);
        }

        let head = this.ddl.getHead();
        head.putValue(key, value);
        this.map.set(key, head);
    }

    dec(key) {
        let node = this.map.get(key);
        if (!node) {
            throw new Error("key Not Found");
        }

        if (node.freq === 1) {
            // Fully remove key
            node.deleteValue(key);
            this.map.delete(key);
            if (node.size() === 0) {
                this.ddl.remove(node);
            }
            return;
        }

        if (!node.prev || node.prev.freq != node.freq - 1) {
            let newNode = new NodeWithkeys(node.freq - 1);
            this.ddl.insertBefore(newNode, node);
        }

        node.prev.putValue(key, node.getValue(key));
        node.deleteValue(key);
        if (node.size() == 0) {
            this.ddl.remove(node);
        }
        this.map.set(key, node.prev);
    }

    print() {
        this.ddl.printData();
    }
}

let cache = new LFUCache(3);
cache.put(1, "1");
cache.put(2, "2");
cache.put(3, "3");
cache.put(1, "1");
cache.put(2, "2");
cache.put(3, "4");
cache.print();
cache.put(5, "5");
cache.put(6, "5");

