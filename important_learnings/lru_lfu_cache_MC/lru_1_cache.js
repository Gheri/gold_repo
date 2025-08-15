import { DoublyLinkedList, Node } from "./datastructures/dll.js";

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.ddl = new DoublyLinkedList()
        this.map = new Map();
    }

    get(key){
        let node = this.map.get(key);
        if(!node) {
            throw new Error("key Not Found");
        }
        // TODO optimize
        this.ddl.remove(node);
        this.ddl.insertFromFront(node);

        return node.data.value;
    }

    put(key, value) {
       let node = this.map.get(key);
       if(node) {
        node.data = {key, value};
        return this.get(key);
       }

       let newNode = new Node({key, value});
       this.ddl.insertFromFront(newNode);
       this.map.set(key, newNode);

       if(this.ddl.size > this.capacity) {
        this.ddl.remove(this.ddl.getTail());
       }
    }

    print() {
      this.ddl.printObjects();
    }
}

let cache = new LRUCache(3);
cache.put(1, "1");

cache.put(2, "2");
cache.put(3, "3");
cache.put(4, "4");


cache.get(3);
cache.get(2);
cache.print();