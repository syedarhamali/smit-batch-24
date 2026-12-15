var cities = ["Karachi" , "Lahore" , "Islamabad" , "Skardu" , "Nawabshah" ]


cities.slice(1,2) // ["Lahore"]
cities.slice(1,3) // ["Lahore", "Islamabad"] 

var yourcity = prompt("Enter your city?")
cities.push(yourcity)

//   start    ,  end  , incr/decr
for(var i = 0 ; i < cities.length; i++){
    console.log(cities[i], "ye loop se aya he")
}