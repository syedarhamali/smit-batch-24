// var ticketNumberWinner = 5;
// var userInput = +prompt("Enter your number?");

// if(userInput !== ticketNumberWinner){
//     console.log("better luck next time!")
// }else{
//     console.log("you are a winner!")
// }



11 > 10 // true (kiya 11 number 10 se bara he ?? han)
11 < 10 // true (kiya 11 number 10 se chota he ?? naa)
11 >= 10 // true (kiya 11 number 11 k brabar he ya us sy bara he ?? han)
11 <= 10 // false (kiya 11 number 11 k brabar he ya us sy chota he ?? han)


// var ticketNumberWinner1 = 5;
// var ticketNumberWinner2 = 10;
// var ticketNumberWinner3 = 50;

// var userInput = +prompt("Enter your number?");

// if (userInput === ticketNumberWinner1) {
//     console.log("you are a winner!")
// } else if (userInput === ticketNumberWinner2) {
//     console.log("you are a winner!")

// } else if (userInput === ticketNumberWinner3) {
//     console.log("you are a winner!")

// } else {
//     console.log("better luck next time!")
// }






var userNationality = prompt("what's your nationality?");
var userAge = +prompt("what's your age?");
var isCNIC = prompt("do you have CNIC?");


// if(userNationality === 'Pakistani'){
//     console.log("vote de skty")
// } else if(userAge >= 18){
//     console.log("vote de skty")
// } else if(isCNIC === 'yes'){
//     console.log("vote de skty")
// } else{
//     console.log("ghar jao")
// }

if(userNationality === "pakistani" && userAge >= 18 && isCNIC === 'yes'){
    console.log("vote de skty")
} else{
    console.log("ghar jao")
}