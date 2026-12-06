`use strict`;


class NumberNode {
    constructor(value) {
        this.type = 'NUMBER';
        this.value = Number(value);
    }
}

class ActionNode {
    constructor(operator, leftNode, rightNode) {
        this.type = 'ACTION';
        this.operator = operator;
        this.left = leftNode;
        this.right = rightNode;
    }
}

let myTree = new ActionNode(`+`, new NumberNode(5), new ActionNode(`*`,  new NumberNode(10), new NumberNode(2)));
console.log(JSON.stringify(myTree, null, 2));
