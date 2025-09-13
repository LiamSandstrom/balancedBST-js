class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export default class Tree {
  #root;
  constructor(arr) {
    this.#root = this.buildTree(this.cleanArray(arr));
  }

  buildTree(arr) {
    if (arr.length === 0) return null;

    const root = new Node(null);
    const stack = [];
    stack.push({ node: root, start: 0, end: arr.length - 1 });

    while (stack.length > 0) {
      const { node, start, end } = stack.pop();
      const middle = start + Math.floor((end - start) / 2);
      node.value = arr[middle];

      if (end > middle) {
        node.right = new Node(null);
        stack.push({ node: node.right, start: middle + 1, end: end });
      }

      if (start < middle) {
        node.left = new Node(null);
        stack.push({ node: node.left, start: start, end: middle - 1 });
      }
    }

    return root;
  }

  insert(value) {
    if (this.#root === null) {
      this.#root = new Node(value);
      return this.#root;
    }
    let node = this.#root;

    while (true) {
      //right
      if (value > node.value) {
        if (node.right === null) {
          node.right = new Node(value);
          return node.right;
        }
        node = node.right;
      }
      //left
      else if (value < node.value) {
        if (node.left === null) {
          node.left = new Node(value);
          return node.left;
        }
        node = node.left;
      }
      //Duplicate
      else {
        console.log("Number already exists!");
        return null;
      }
    }
  }

  deleteItem(value) {
    if (this.#root === null) return;
    this.#root = this.#deleteNode(this.#root, value);
  }

  #deleteNode(node, value) {
    if (!node) return null;

    if (value > node.value) {
      node.right = this.#deleteNode(node.right, value);
    } else if (value < node.value) {
      node.left = this.#deleteNode(node.left, value);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      let smallest = node.right;
      while (smallest.left) smallest = smallest.left;
      node.value = smallest.value;
      node.right = this.#deleteNode(node.right, smallest.value);
    }

    return node;
  }

  find(value) {
    return this.#recursiveFind(this.#root, value);
  }

  #recursiveFind(node, value) {
    if (node === null) return null;
    if (node.value === value) return node;
    return value > node.value
      ? this.#recursiveFind(node.right, value)
      : this.#recursiveFind(node.left, value);
  }

  levelOrderForEach(callback) {
    if (!callback) throw new Error("No callback provided");
    if (!this.#root) {
      console.log("Empty Tree :(");
      return;
    }

    let node = this.#root;
    const q = [node];
    let index = 0;

    while (index < q.length) {
      node = q[index];
      callback(node);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
      index++;
    }
  }

  levelOrderForEachRecursion(callback, q = [this.#root], i = 0) {
    if (!callback) throw new Error("no callback provided");
    if (i >= q.length) return;

    const node = q[i];
    callback(node);

    if (node.left !== null) q.push(node.left);
    if (node.right !== null) q.push(node.right);

    this.levelOrderForEachRecursion(callback, q, i + 1);
  }

  inOrderForEach(callback, node = this.#root) {
    if (!node) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }
  preOrderForEach(callback, node = this.#root) {
    if (!node) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }
  postOrderForEach(callback, node = this.#root) {
    if (!node) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  height(value) {
    const node = this.find(value);
    if (!node) return null;

    return this.#heightRecursion(node);
  }

  #heightRecursion(node) {
    if (!node) return -1;

    const l = this.#heightRecursion(node.left);
    const r = this.#heightRecursion(node.right);
    return 1 + Math.max(l, r);
  }

  depth(value, node = this.#root) {
    if (!node) return null;
    if (node.value === value) return 0;

    if (value > node.value) {
      if (node.right !== null) return 1 + this.depth(value, node.right);
    } else if (value < node.value) {
      if (node.left !== null) return 1 + this.depth(value, node.left);
    } else return null;

    return null;
  }

  isBalanced() {
    const [largest, smallest] = this.#isBalancedRecursion(this.#root);

    //console.log(`Largest value:${largest} \nSmallest value:${smallest}`);
    return largest - smallest > 1 ? false : true;
  }

  #isBalancedRecursion(node) {
    if (!node) return [-1, -1];

    let left = this.#isBalancedRecursion(node.left);
    let right = this.#isBalancedRecursion(node.right);

    let largest = left[0] > right[0] ? left[0] : right[0];
    let smallest = left[1] < right[1] ? left[1] : right[1];

    return [largest + 1, smallest + 1];
  }

  rebalance() {
    this.#root = this.buildTree(this.treeToArrayInOrder());
  }

  treeToArrayInOrder() {
    const arr = [];

    this.inOrderForEach((node) => {
      arr.push(node.value);
    });

    return arr;
  }

  cleanArray(arr) {
    return this.removeDuplicates(arr).sort((a, b) => a - b);
  }

  removeDuplicates(arr) {
    const set = new Set();
    return arr.filter((item) => {
      if (set.has(item)) return false;
      set.add(item);
      return true;
    });
  }

  prettyPrint(node = this.#root, prefix = "", isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }
}
