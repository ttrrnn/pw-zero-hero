//Loops

// console.log('Hello World!')
// console.log('Hello World!')
// console.log('Hello World!')
// console.log('Hello World!')
// console.log('Hello World!')

// for(statement1; statement2; statement3){
//     //statement1 -- what we want to start with
//     //statement2 -- how long we want to run and when to stop
//     //statement3 -- what we want to do after each cycle
// }

//for loop (for i loop)
for(let i=0; i<5; i++){
    console.log('Hello World! ' +i)
}

var cars = ["Volvo", "Toyota", "Tesla"]
// for of loop
for(let car of cars){
    console.log(car)
    if(car == "Toyota"){
        break
    }
}

//ES6 syntax for each loop
console.log('\nES6 Method:')
cars.forEach( car => {
    console.log(car)
})