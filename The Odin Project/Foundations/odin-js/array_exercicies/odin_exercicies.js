function repeatString(text, num) {
    let newText = ""
    for (let i = 0; i < num; i++) {
        newText += text
    }
    return newText
}

console.log(repeatString("oi", 5))

function reverseString(text) {
    return text.split("").reverse().join("")
}

console.log(reverseString("olap"))

function removeFromArray(arr, num) {
    let i = 0
    while (i < arr.length) {
        if (arr[i] == num) {
            delete arr[i] //delete is a build-in array method
        }
        i += 1
    }
    return arr
}

let arrToRemove = [1, 2, 3, 4, 5]
console.log(removeFromArray(arrToRemove, 3)) 


function sumAll(numMin, numMax) {
    let i = numMin;
    let total = 0;
    for (i; i <= numMax; i++) {
        total += i
    }
    return total
}

console.log(sumAll(1, 4))



function convertToCelsius(temperature) {
    return (((temperature - 32) * 5 ) / 9)
}

function convertToFahrenheit(temperature) {
    return (temperature * 1.8) + 32
}

let temperature = 0
console.log(`C to F: ${convertToFahrenheit(temperature)}`)
console.log(`F to C: ${convertToCelsius(32)}`)