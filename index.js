
import { Node, DoublyLinkedList } from "./datastructures/dll.js"

class DataStructure {
    constructor() {
        this.freqMap = new Map();
        this.countMap = new Map();
        this.queue = new DoublyLinkedList();
    }

    decr(key) {
        let oldCount = this.freqMap.get(key) || 0; // 2
        if(oldCount == 0) {
            return;
        }
        let newCount = oldCount - 1; // 1
        if(newCount > 0) {
            this.freqMap.set(key, newCount); // 1
        } else {
            this.freqMap.delete(key);
        }
        
        let oldCountNode = this.countMap.get(oldCount); // {3}
        let newCountNode = null;
        if (this.countMap.get(newCount)) {
            newCountNode = this.countMap.get(newCount); // {2}
        } else if(newCount > 0){
            newCountNode = new Node(new Set());// {1}
            this.queue.insertBefore(newCountNode, oldCountNode);
            this.countMap.set(newCount, newCountNode); // 1 -> {[A]}
        }
        if(newCountNode){
            newCountNode.data.add(key);
        }
        oldCountNode.data.delete(key);
        if(oldCountNode.data.size == 0) {
            this.countMap.delete(oldCount);
            this.queue.remove(oldCountNode);
        }
    }

    incr(key) {
        let currentCount = this.freqMap.get(key) || 0; // 0
        let newCount = currentCount + 1; // 1
        this.freqMap.set(key, newCount); // 1

        let oldCountNode = this.countMap.get(currentCount); // 0
        let countNode = null;
        if (this.countMap.get(newCount)) {
            countNode = this.countMap.get(newCount);
        } else {
            countNode = new Node(new Set());// {1}
            if(oldCountNode) {
                this.queue.insertAfter(oldCountNode, countNode);
            } else {
                this.queue.insertFromFront(countNode);// {1, [A]}
            }
        }
        countNode.data.add(key);
        this.countMap.set(newCount, countNode); // 1 -> {[A]}
        
        if(!oldCountNode) {
            return;
        }
        oldCountNode.data.delete(key);
        if(oldCountNode.data.size == 0) {
            this.countMap.delete(currentCount);
            this.queue.remove(oldCountNode);
        }else {
            this.countMap.set(currentCount, oldCountNode);
        }

    }

    getMinKeys() {
        if(this.queue.size == 0){
            return new Set();
        }
        return this.queue.getHead().data;
    }

    getMaxKeys() {
        if(this.queue.size == 0){
            return new Set();
        }
        return this.queue.getTail().data;
    }

    print() {
        let node = this.queue.getHead();
        while(node != null) {
            console.log(node.data);
            node = node.next;
        }
    }
}

let ds = new DataStructure();

ds.incr("B")
ds.incr("B")

ds.incr("C")
ds.incr("C")

ds.incr("D")
ds.incr("A")
ds.incr("B")

ds.incr("B")
ds.incr("A")
ds.incr("A")

ds.decr("B");
ds.decr("B");
ds.decr("B");

ds.print();

