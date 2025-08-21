//Relational and Equality Operations

// Relational or comparison operators
// > - more than
// < - less than
// >= - more than or equal
// <= - less than or equal

var results = 10 > 5
console.log(`is 10 > 5? ${results}`)
results = 4 > 5
console.log(`is 4 > 5? ${results}`)
results = 4 < 5
console.log(`is 4 < 5? ${results}`)
results = 5 < 5
console.log(`is 5 < 5? ${results}`)

//equality operators
var x = 1
console.log(x == '1')   // loose comparison -- checks value without checking data type
console.log(x === '1')  // strict comparison -- checks value AND data type
console.log(x === 1)