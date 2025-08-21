//Logical Operators

// Logical "AND"
console.log(true && true)   //all values have to be TRUE for expression to be TRUE
console.log(true && false)

// Logical "OR"
console.log(true || true)   //any value should be TRUE for expression to be TRUE
console.log(true || false)
console.log(false || false)

var ageIsMoreThanEighteen = true
var isUSCitizen = true

var eligibilityForDriversLicense = ageIsMoreThanEighteen && isUSCitizen
console.log('This customer is eligible for DL: ' + eligibilityForDriversLicense)

ageIsMoreThanEighteen = false
isUSCitizen = false
eligibilityForDriversLicense = ageIsMoreThanEighteen && isUSCitizen
console.log('This customer is eligible for DL: ' + eligibilityForDriversLicense)

ageIsMoreThanEighteen = true
isUSCitizen = false
eligibilityForDriversLicense = ageIsMoreThanEighteen && isUSCitizen
console.log('This customer is eligible for DL: ' + eligibilityForDriversLicense)

// Logical "NOT"
console.log(!true)
console.log(6 == 10)
console.log(6 !== 10)