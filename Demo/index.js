// 2. Chapter 2 Practice 

// Problem-1

// age = 15
// if (age < 20 && age > 10) {
//     console.log("Your are Eligible!")

// }
// else {
//     console.log("You are not Eligible!")
// }


// // DATA TYPE

// var employee = {
//     Name: "Virat Kohli",
//     Mob: "08955455645",
//     id: 1244

// };

// console.log(employee)

// problem -3

// function divsiv(num) {
//     if (num % 2 == 0 && num % 3 == 0) {
//         console.log(num + " is divisible")
//     }
//     else {
//         console.log(num + " not divisibable")
//     }

// };

// divsiv(48);

// CHAPTER 3 PRACTICE SET LOOPS AND FUNCTION

// var marks = {
//     harry:98,
//     rohan:80,
//     aakash:50
// }

// var keys = Object.keys(marks);

// for (let i = 0; i < keys.length; i++) {
//     let key = keys[i];
//     console.log(key, marks[key]);
// }

// for (key in marks){
//     console.log(key, marks[key])
// }


// Generate random number between 1 and 100
// let correctNumber = Math.floor(Math.random() * 5) + 1;

// let guess = null;

// while(guess !== correctNumber){
//     guess = Number(prompt("Guess a Number: "));
//     if (guess<correctNumber){
//         alert("Too Low!, Try Again!");
//     }
//     else if (guess>correctNumber){
//         alert("Too High!, Try Again!");
//     }
//     else{
//         alert("Hurry You guessed the Right Number");
//     }
// }

let employee= {
    first_Name : "Paban",
    last_Name : "Sardar",
    Age : 26,
    Org : "Harsac"

}
let up = Object.values(employee).map(v => typeof v === "string" ? v.toUpperCase(): v);
console.log(up)


// let Phase = "600 rupee need but Please give me 1000"

// let num = Phase.match(/\d+/)[0];
// console.log(num)