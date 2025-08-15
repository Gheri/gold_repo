/**
 * Design and implement an in-memory Queue.
The queue should be in-memory and should not require access to the file system/data store. 
You can create multiple topics and push messages to each topic.
Messages(type = String ) can be published on a topic by a producer/publisher
Consumers can subscribe to a topic and start consuming messages.
There can be multiple producers and consumers.
A producer can publish to multiple topics.
A consumer can listen to multiple topics.
Implement consumer group, message will be received by any consumer from the consumer group. A message can be consumed by only one consumer per consumer group
The consumer should print "<consumer_id> received <message>" on receiving the message.


Function Requirements
1. FIFO gaurantees
2. Pub / Sub with mutiple
3. Consumer Group when added can start from offset 0 (Nice to have)
4. Disk, single machine erquirements, async
5. Implement basic Exception
6. Queue
 */

// clientc an use this to push into queue

/**
 * Client can 
 *   create topic on queue (with or without fifo)
 *   reate Producers for Topic
 *   create Consumers for Topic
 *   create Consumer groups for Topic
 
 * Producers
 * 
 *   produce messages to topic  
 * 
 * Consumers
 *   
 *   consume the messages from topic
 * 
 * Consumer Group
 *  
 *   Add Consumer to group
 *   consume messages from topic as group
 * 
 * 
 * Queue
 *   create topic with queue guarantees (fifo or standard)
 *   produce messages to topic
 *   maintain the roder of messages if required
 *   subscribe to topic with or without customer group name
 *   poll For messages if required (Nice to have)
 */

// shall we have topic here also as we send topic name in produceMessage
class Producer {
    constructor(pName) {
      this.pName = pName;
      this.topics = new Map();
    }
    
    addTopic(topic) {
        this.topics.set(topic, topic)
      }

    produceMessage(topic, message) {
        // producing some messages
        queue.produceMessage(this.topics.get(topic), message);
    }
}

class Consumer {
    constructor(cName) {
      this.cName = cName;
      this.topics = new Map();
      this.topicOffset = new Map();
    }

    addTopic(topic) {
      this.topics.set(topic, topic)
      this.topicOffset.set(topic, 0);
    }

    poll(topic) {
        let message = queue.pollMessages(this.topics.get(topic), this.topicOffset.get(topic));
        let currentOffset = this.topicOffset.get(topic);
        this.topicOffset.set(topic, currentOffset + 1);
        // commit to topic
        console.log("Consumer " + this.cName + " recieved " + message);
    }
}

// Client can produce messages
class Queue {
    constructor(name) {
       this.name = name;
       this.topics = new Map();
    }

    createTopic(topic, fifo) {
       // TODO add validations for same etc... 
       let newTopic = new Topic(topic, fifo);
       this.topics.set(topic, newTopic);

       console.log("Topic is Created "+ topic + " is fifo: " + fifo);
    }

    registerProducer(producer, topic) {
       // TODO is non existing topic 
       
       this.topics.get(topic).addProducer(producer);
    }

    registerConsumer(consumer, topic) {
        this.topics.get(topic).addConsumer(consumer);
    }

    produceMessage(topic, message) {
        this.topics.get(topic).appendMessage(message);
    }

    // consumer group
    pollMessages(topic, offset) {
        return this.topics.get(topic).consumeMessage(offset);
    }
}

class Topic {
    constructor(tname, fifo) {
        this.tname = tname;
        this.subs = new Map();
        this.prods = new Set();
        this.messages = [];
    }

    addProducer(producerName) {
       this.prods.add(producerName);
    }

    // TODO when it tries to add again after restart
    // send some details to consumers
    addConsumer(consumerName) {
        if(!this.subs.has(consumerName)) {
            this.subs.set(consumerName, 0);
        }
    }

    appendMessage(message) {
        this.messages.push(message);
    }

    consumeMessage(offset) {
        return this.messages[offset];
    }

    // failure scenarios
    commitOffset(consumer, offset) {
       this.subs.set(consumer, offset);
    }
}

let queue = new Queue("demo");
queue.createTopic("Topic1", false);
queue.createTopic("Topic2", false);

let consumer1 = new Consumer("consumer1");
let consumer2 = new Consumer("consumer2");
let consumer3 = new Consumer("consumer3");
let consumer4 = new Consumer("consumer4");
let consumer5 = new Consumer("consumer5");

consumer1.addTopic("Topic1");
consumer2.addTopic("Topic1");
consumer3.addTopic("Topic1");
consumer4.addTopic("Topic1");
consumer5.addTopic("Topic1");

consumer1.addTopic("Topic2");
consumer3.addTopic("Topic2");
consumer4.addTopic("Topic2");


let producer1 = new Producer("producer1");
let producer2 = new Producer("producer2");

producer1.addTopic("Topic1");
producer1.addTopic("Topic2");

producer1.produceMessage("Topic1", "Message 1");
producer1.produceMessage("Topic2", "Message 21");

consumer1.poll("Topic1")

producer1.produceMessage("Topic1", "Message 100");
producer1.produceMessage("Topic2", "Message 2100");

consumer1.poll("Topic1")
consumer2.poll("Topic1");
/**
 * 
/**
 * Create 2 topics: Topic1 and Topic2.
Create 2 producers: Producer1 and Producer2.
Create 5 consumers: Consumer1, Consumer2, Consumer3, Consumer4, and Consumer5.
Make all 5 consumers subscribe to Topic1.
Make consumers 1, 3, and 4 subscribe to Topic2.
Make producer1 publish message "Message 1" to Topic1
Make producer1 publish message "Message 2" to Topic1
Make producer2 publish message "Message 3" to Topic1
Make producer1 publish message "Message 4" to Topic2
Make producer2 publish message "Message 5" to Topic2
 */