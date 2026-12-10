// debugger
// var age = 18;
// var nationality = 'Pakistani'


// if (age >= 18) {
//     if (nationality == "Pakistani") {
//         console.log("vote de skty ho")
//     } else {
//         console.log("app pakistani nh ho")
//     }
// } else {
//     console.log("vote nh de skty ho")
// }


// var student1 = "Adeem"
// var student2 = "Toufeeq"
// var student3 = "Saim"
// var student4 = "Aman"


// console.log(student1)
// console.log(student2)
// console.log(student3)
// console.log(student4)


// index number    0      ,     1  ,      2    ,   3
// var students = ["Adeem" , "Toufeeq" , "Saim" , "Aman" ]
// console.log(students)
// console.log(students[3])



var cities = []

console.log(cities)
console.log(cities[1])


cities.push('Karachi') // add from end
cities.push("Islamabad")
cities.push("Skardu")
cities.push("Peshawar")


cities.unshift("Hyderabad") // add from start
cities.unshift("Lahore")
cities.unshift("Hunza")

console.log(cities)


// cities.pop() // remove from end (only one)
// cities.pop()

// cities.shift() //remove from start (only one)
// cities.shift()

console.log(cities)


// Splice 
// cities
// (7) ['Hunza', 'Lahore', 'Hyderabad', 'Karachi', 'Islamabad', 'Skardu', 'Peshawar']
// cities.splice(2, 1)
// ['Hyderabad']
// cities
// (6) ['Hunza', 'Lahore', 'Karachi', 'Islamabad', 'Skardu', 'Peshawar']
// cities.splice(3 , 0 , "Rawalpindi")
// []
// cities
// (7) ['Hunza', 'Lahore', 'Karachi', 'Rawalpindi', 'Islamabad', 'Skardu', 'Peshawar']
// cities
// (7) ['Hunza', 'Lahore', 'Karachi', 'Rawalpindi', 'Islamabad', 'Skardu', 'Peshawar']
// cities.splice(1,1 , "Hyderabad")
// ['Lahore']
// cities
// (7) ['Hunza', 'Hyderabad', 'Karachi', 'Rawalpindi', 'Islamabad', 'Skardu', 'Peshawar']