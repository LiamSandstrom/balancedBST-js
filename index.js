import Tree from "./bst.js";
import { randomArray } from "./helpers.js";
import { randomNumber } from "./helpers.js";

const length = 100;
const arr = randomArray(length);
const tree = new Tree(arr);

console.log(tree.isBalanced());
tree.prettyPrint();
console.log("Level order:");
tree.levelOrderForEach((node) => console.log(node.value));
console.log("Pre order:");
tree.preOrderForEach((node) => console.log(node.value));
console.log();
console.log("Post order:");
tree.postOrderForEach((node) => console.log(node.value));
console.log();
console.log("In order:");
tree.inOrderForEach((node) => console.log(node.value));

for(let i = 0; i < 10; i++){

tree.insert(randomNumber(101, 999))
}
tree.prettyPrint()

console.log(tree.isBalanced())
tree.rebalance()
tree.prettyPrint()
console.log(tree.isBalanced())

console.log(tree.isBalanced());
tree.prettyPrint();
console.log("Level order:");
tree.levelOrderForEach((node) => console.log(node.value));
console.log("Pre order:");
tree.preOrderForEach((node) => console.log(node.value));
console.log();
console.log("Post order:");
tree.postOrderForEach((node) => console.log(node.value));
console.log();
console.log("In order:");
tree.inOrderForEach((node) => console.log(node.value));