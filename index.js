// DOM Manipulation
// DOM - Document Object Model

// let myHeading = document.querySelector(".my-heading");
// let myButton = document.getElementById("btn");

// let myResult = document.querySelector(".result");

// let firstNumber = 10;
// let secondNumber = 12;

// function addNumbers() {
//     let result = firstNumber + secondNumber

//     myResult.textContent = result;
// }

// myButton.addEventListener("click", addNumbers)




function greetUser(name) {
    console.log("Hello Mr " + name)
    return "Hello Mr " + name;
}

let greeResult = greetUser("Mike Tyson")

// console.log(myHeading);
// console.log(myButton);
// console.log(myResult);

//Variables
// Program flow  



// if , if else
// loops: for, while, do while 


// let userAge = 25;

// if (userAge > 18) {
//     console.log("User is greater than 18 yo")
//     greetUser("Helen Fischer")
// } else {
//     console.log("User is less than 18")
// }

// let startingNumber = 1;
// let passwordLengh = 4;

// if (passwordLengh < 4) {
//     console.log("You password must be greated than 3 characters")
// } else {
//     console.log("Login successfully")
// }



// let number = 1;

// while (number <= 20) {
//     console.log(number)
//     ++number
// }

// for (let number = 50; number >= 1; --number) {

//     if (number % 2 !== 0) {
//         console.log(number)
//     }
// }


// Martha, David, Joseph

// console.log("User placed an order")
// console.log("user receives an email")
// console.log("Order is delivered")

function placeOrder(name, email) {
    console.log("Order placed by " + name)
    console.log("email delivered to " + email)
    console.log("Order is delivered")
}



// placeOrder("Mike", "mike@gmail.com")
// placeOrder("martha", "martha@gmail.com")
// placeOrder("joseph", "mike@gmail.com")
// placeOrder("david", "david@gmail.com")


// function addThreeNum(num1, num2, num3, num4) {

//     let result = num1 + num2 + num3 + num4;

//     return result;

// }

const addTrheenum = (num1, num2, num3) => {
    let result = num1 + num2 + num3;
    return result;
}

let calculation = addThreeNum(4, 1, 2)

console.log(calculation)

let calculation2 = addThreeNum(10, 20, 30)
console.log(calculation2)