

let str1 = 'hello'
let str2="i am str2"
let str3="i am str3"

console.log(typeof str1,str1);
console.log(typeof str2,str2);
console.log(typeof str3,str3);

// how to find the length of string
console.log(str1.length);
console.log(`The length of the ${str1} is ${str2} `);

// methods of String
// This method is used to convert into one case to uppercase

let Upper = str1.toUpperCase();
console.log(Upper);
console.log(str1);

let lower = str2.toLowerCase();
console.log(lower);

// 3. trim()

// it is used to remove the space from both the sides
// it returing one new string.

let empName = "Miller"
console.log(empName)
console.log(empName.length)

let emp = empName.trim()
console.log(emp)
console.log(emp.length)


// 4.indexOf()

// This method is used to return the index of the given character
// It will take the first appearance of the given character

console.log(str1.indexOf('o'))
console.log(empName.indexOf('l'))

// 5.lastIndexOf()

// This method is used to return the index of the given character
// it will take the last appearance of the given character.

console.log(empName.lastIndexOf('l'))


// 6.charAt()
// This method is used to know the character,present in the given position.

console.log(empName.charAt(4))
console.log(empName.charAt(2))


// Reverse the string with buildIn()

let str="Sathish"

console.log(str.split("").reverse().join(""))



// 7. incules()

//  it is used to know the given string is present or not.
// if ti is present it will return tre else it will return false.

let msg = "I am from chennai"

console.log(msg.includes("chennai"))
console.log(msg.includes("Bangalore"))

// 8. concat()

// it is used to combine true or more than two strings and it will return one new string.

let str4="hello"
let str5="how are you"

console.log(str4.concat(" ",str5," ?"))

// 9. Replace()

// it is used to replace one string with another string.
// it wlll replace only the first occurance.

let msg2 = "I am from Bangalore,I love chennai"

console.log(str4.replace("l","$"));

console.log(msg2.replace("Bangalore","Chennai"))

// 10. =replaceAll()

// it is used to replace one string with another string.
// it will replace all the occurance.

console.log(str4.replaceAll("l","$"));

console.log(msg2.replaceAll("Bangalore","Chennai"))

// 11.split()

// it is used to convert any string into arrray.


let str6 = "we love javascript"

console.log(str6.split(" "))
console.log(str6.split(""))
console.log(str6.split())
console.log(str6.split("a"))



let susan="Sanjay"
console.log(susan.slice(1,4))
console.log(susan.slice(-1))
console.log(susan.slice(-3,-1))
console.log(susan.slice(2,6))
console.log(susan.slice(1,3))
console.log(susan.slice(-2))


