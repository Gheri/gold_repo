
  /**
  
   * Deletes all duplicates such that each element appears only once.
  
   * @param {ListNode | null} head - The head of the linked list.
  
   * @return {ListNode | null} The modified list head with duplicates removed.
  
   */
  
  const deleteDuplicates = (head) => {
  s
      let currentNode = head;
  
  
      // Loop through the list while the current node and the next node are not null
  
      while (currentNode && currentNode.next) {
  
          // Compare the current node value with the next node value
  
          if (currentNode.val === currentNode.next.val) {
  
              // If they are equal, skip the next node by pointing to node after next.
  
              currentNode.next = currentNode.next.next;
  
          } else {
  
              // If they are not equal, move to the next node
  
              currentNode = currentNode.next;
  
          }
  
      }
  
  
      // Return the head of the modified list
  
      return head;
  
  };