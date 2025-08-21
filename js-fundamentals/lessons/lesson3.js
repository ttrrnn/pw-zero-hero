//Objects and Arrays

//object
var customer = {
    firstName: 'John',
    lastName: 'Smith',
    cars: ["Volvo", "Toyota", "Tesla"]
}
console.log(customer)
console.log(customer.firstName)
console.log(customer.lastName)
console.log(customer['lastName'])

// Dot notation
customer.firstName = "Mike"
// Bracket notation
customer['lastName'] = "Silver"
console.log(`${customer.firstName} ${customer.lastName}`)

//arrays
var car = ["Volvo", "Toyota", "Tesla"]
console.log(car[0])
console.log(car[1])
car[1] = "BMW"
console.log(car[1])
console.log(customer.cars[0])
customer.cars[0] = "Subaru"
console.log(customer.cars[0])