//TypeScript vs JavaScript

var customerFirstName = "John"
var customerLastName = "Smith"
var customerAge = 25

//can define type explictly
var customerFirstName: string = "John"
var customerLastName:string = "Smith"
var customerAge: number = 25

//TypeScript will prevent us from assigning a number to a string type
// customerFirstName = 100

type Customer = {firstName: string, lastName: string, active: boolean}
var firstCustomer: Customer = {
    firstName: "Mary", 
    lastName: "Johns", 
    active: true
}