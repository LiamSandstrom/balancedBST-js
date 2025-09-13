# Binary Search Tree (BST)

A simple **Binary Search Tree** implementation in JavaScript with support for insertion, deletion, search, traversal, balancing, and pretty printing.

## Features

- Insert, delete, and search nodes
- In-order, pre-order, post-order, and level-order traversals
- Compute node height and depth
- Check if tree is balanced
- Rebalance an unbalanced tree
- Pretty-print tree structure

## Usage

```js
import Tree from "./Tree.js";

const tree = new Tree([1, 7, 4, 23, 8, 9, 67, 324, 6345]);

tree.prettyPrint();
tree.insert(50);
console.log(tree.find(23));
console.log(tree.isBalanced());
tree.rebalance();
tree.prettyPrint();
```
