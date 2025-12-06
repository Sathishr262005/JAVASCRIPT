

// ! Json => Javascript object notation.

// JSON(JavaXcript Object Notation) is a lightweight data. Intercharge format
// That is easy for humans to read and write, easy for machines to parse and generate.

// ! Advantages of JSON

//? Human-Readable:

// Json's structure is easy for sevelopers to understand and write.

//? Lightweight :

// JSON is a minimall format tat reduces the size of the data beng transmitted.

// ? - Language- Independent:

// Json can bee used with many programming language.
// 


// ! 1. JSON.stringify()

// it is used to convert javascript object into json.

let student={
    name : "Sathish",
    sid : 123
}

console.log(student);

let jsondata = JSON.stringify(student);

console.log(jsondata);

console.log(typeof student);

// ! 2. JSON.parse()

// it is used to convert jsondata into javascript object.

let student1 = JSON.parse(jsondata)

console.log(student1)


// How to take a data from user.

// let sname = prompt("enter your name")
// let age = prompt("enter your age")
// let phone =prompt("enter the number")

// alert(sname)
// alert(age)
// alert(phone)

// let num1 =parseInt (prompt("Enter the first number"))
// let num2 =parseInt (prompt("Enter the second number"))

// let sum = num1 + num2

// alert(sum)

console.log("20")
console.log(parseInt("20"))

console.log(parseInt("abc"))

console.log(parseInt("20abc"))

console.log(parseInt("20abc10"))

console.log(parseInt("abc100"))

// ! Diffenerce between == and ===

// == is only check the value

console.log(20 == "20")

// === is the values and type also strickly checked.

console.log(20 === "20")

console.log(20 !="20")

console.log(10 !== "20")