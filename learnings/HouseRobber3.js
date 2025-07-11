/**
 * // Definition for a binary tree node.

class TreeNode {

  val: number;

  left: TreeNode | null;

  right: TreeNode | null;

  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {

    this.val = (val === undefined ? 0 : val);

    this.left = (left === undefined ? null : left);

    this.right = (right === undefined ? null : right);

  }

}


 * Given a binary tree where each node has a value, returns the maximum amount of

 * money you can rob without robbing any two directly-connected houses.

 * 

 * @param {TreeNode | null} root - The root of the binary tree.

 * @returns {number} The maximum amount of money that can be robbed.



function rob(root: TreeNode | null): number {

  /**

   * Performs a depth-first search on the binary tree to calculate the maximum money

   * that can be robbed without directly robbing two connected nodes.

   *

   * @param {TreeNode | null} node - The current node being visited.

   * @returns {[number, number]} A tuple, where the first element is the maximum

   * money that can be robbed when the current node is included and the second element

   * is the maximum when the current node is excluded.



  function performDfs(node: TreeNode | null): [number, number] {

    // Base case: If there's no node, return [0, 0] as there's nothing to rob.

    if (!node) {

      return [0, 0];

    }


    // Recursively perform DFS on the left and right subtrees.

    const [leftWithCurrent, leftWithoutCurrent] = performDfs(node.left);

    const [rightWithCurrent, rightWithoutCurrent] = performDfs(node.right);


    // Include the current node's value and add the money from child nodes

    // when the current node is not robbed (as you can't rob two directly connected nodes).

    const withCurrent = node.val + leftWithoutCurrent + rightWithoutCurrent;


    // Exclude the current node's value and take the maximum money from either robbing or not

    // robbing the child nodes.

    const withoutCurrent = Math.max(leftWithCurrent, leftWithoutCurrent) + Math.max(rightWithCurrent, rightWithoutCurrent);


    // Return the calculated values in a tuple.

    return [withCurrent, withoutCurrent];

  }


  // Perform the DFS on the root and return the maximum of the two scenarios: 

  // robbing or not robbing the root node.

  return Math.max(...performDfs(root));

}
 **/