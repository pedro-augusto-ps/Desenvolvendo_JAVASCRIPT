function camelize(word) {
    //Write the function camelize(str) that changes dash-separated words like “my-short-string” 
    //into camel-cased “myShortString”.
    //That is: removes all dashes, each word after dash becomes uppercased.

    let newWord = word.split("") //.split method need a argument ""
    for (let i=0; i < newWord.length; i++) {
        if (newWord[i] == "-") {
            newWord[i] = "";
            newWord[i+1] = newWord[i+1].toUpperCase()
            console.log
        }
        else {
            console.log(i)
        }
    }
    newWord = newWord.join("")
    return newWord
}
word = "background-color"
console.log(camelize(word))

//----------------------------

function filterRange(arr, a, b) {
    let higher = arr.map(num => isHigher)
    // let lower = arr.filter(isLower)
    console.log(higher)
    // console.log(lower)
}

function isHigher(a, num) {
    if (a >= num) {
        return a;
    }
}

// function isLower(b, num) {
//     if (b <= num) {
//         return b;
//     }
// }

const arr = [1, 2, 3, 4, 5]
const a = 5
const b = 1
filterRange(arr, a, b)

//

let arr4 = [3, 5, 10, 1, 20, -10]
let sortedArr4 = arr4.sort()
console.log(sortedArr4.reverse())

function copySorted(arr) {
  return arr.slice().sort();
}

let arr5 = [3, 5, 10, 1, 20, -10];
let arrSorted = copySorted(arr5);

console.log(arrSorted);
console.log(arr5);
