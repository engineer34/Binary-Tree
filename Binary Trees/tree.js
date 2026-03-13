//reference for my code: 
//https://www.geeksforgeeks.org/dsa/sorted-array-to-balanced-bst/
class Node {
    constructor(data, left, right){
        this.data = data;
        this.left = left;
        this.right = right;
    }
}
//this is really just showing one node in the tree, 
//our tree class will hold the root node
class Tree{
    constructor(arr){
        this.root = this.buildTree(arr)
    }
    buildTree(arr){
        //romove duplacites from listt
        arr=[...new Set(arr)]
        //sort numbers
        arr.sort((a,b)=>a-b)
        return this.build(arr, 0, arr.length -1)
    }
    build(arr, start, end){
        if(start>end) return null
        let mid = start + Math.floor((end - start) / 2)
        let root = new Node(arr[mid])
        root.left = this.build(arr, start, mid -1)
        root.right = this.build(arr, mid + 1, end)
        return root
    }
    insert(value, node = this.root) {

    if (node === null) {
        return new Node(value);
    }

    if (value < node.data) {
        node.left = this.insert(value, node.left);
    } 
    else if (value > node.data) {
        node.right = this.insert(value, node.right);
    }

    return node;
}//find value 
find(value, node = this.root){

        if(node === null) return null

        if(value === node.data){
            return node
        }

        if(value < node.data){
            return this.find(value, node.left)
        } else {
            return this.find(value, node.right)
        }
    }
//our delete function 
deleteItem(value, node = this.root){
if(node === null) return node
if(value < node.data){
            node.left = this.deleteItem(value, node.left)
        }
        else if(value > node.data){
            node.right = this.deleteItem(value, node.right)
        }
        else {

        if(node.left === null && node.right === null){
                return null
            }

     if(node.left === null) return node.right
            if(node.right === null) return node.left

            let min = this.minValue(node.right)
         node.data = min
            node.right = this.deleteItem(min, node.right)
        }
            return node
    }//helper funcyion
    minValue(node){
    let current = node
while(current.left !== null){
    current = current.left
}
return current.data
    }
}

// run our list sort into binary tree
//calling our functionality from tree file
let tree = new Tree([1,7,4,23,8,9,4,3,5,6,9,67,6345, 324])
console.log(tree.root)
tree.insert(10)
tree.insert(2)
//show tree root in consolee
console.dir(tree.root, {depth:null})

//strucured differently to make it look easier stepwise
//insert 
