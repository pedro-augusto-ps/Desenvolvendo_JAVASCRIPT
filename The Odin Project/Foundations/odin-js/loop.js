function multiplyTwo(num) {
    return num * 2;
}

let array = [1, 2, 3, 4, 5]
array = array.map(multiplyTwo)
//.map iterated for every number in the array
console.log(array)


const array2 = [10, 9, 8, 7]
const mapedarray2 = array2.map((num) => num * 2)
console.log(mapedarray2)

//
let total = 1 //Initial value for the multiplication
const array3 = [1, 2, 3, 4, 5];
const reducedArray3 = array3.reduce((total, currentItem) => {
    return total * currentItem;
})
console.log(reducedArray3);
