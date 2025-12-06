let employee ={
    ename : "Surabhi",
    sal: 1750,
    eid: 143,
    loc: "kerala"
}
console.log(employee.ename)
console.log("salary is",employee.sal)

let {ename, eid, sal, loc} =employee;
console.log(loc);
console.log(eid)
console.log(ename)

// Shallow copy

let arr1 = [10,20,30,40]
let copy = arr1             //Shallow copy

copy.push(50)

arr1.shift()

console.log(copy)

console.log(arr1)

