//Functions

// Declarative function -- can be called BEFORE declaring
helloOne()
function helloOne(){
    console.log('Hello one!')
}
// helloOne()

// Anonymous function -- must be called AFTER declaring
var helloTwo = function(){
    console.log('Hello two!')
}
helloTwo()

//ES6 function syntax or arrow function -- similar to anonymous function
var helloThree = () => {
    console.log("Hello three!")
}
helloThree()

//Function with arguments
function printName(name){
    console.log(name)
}
printName("John")
printName("Mike")

function printName1(name, lastName){
    console.log(name + ' ' + lastName)
}
printName1("John", "Smith")
printName1("Mike", "Silver")

//Function with return
function multiplyByTwo(number){
    var result = number * 2
    return result
}
var myResult = multiplyByTwo(5)
console.log(myResult)
myResult = multiplyByTwo(20)
console.log(myResult)

//import function
import { printAge } from '../helpers/printHelper.js'
printAge(5)

//import everything
import * as helper from '../helpers/printHelper.js'
helper.printAge(50)