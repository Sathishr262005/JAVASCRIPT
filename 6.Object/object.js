
let Student = {

    sname : "sathish",
    sid : 10,
    isPlayer : true ,
    skill : ['html','css','js','sql'],
    address : {
        city : "chennai",
        pincode : 123567
    }
}
console.log(Student);

// How to access


console.log(Student.sname);
console.log(Student.address.pincode);


// How to Modify

Student.sid = 20;

console.log(Student)

// How to add 

Student.phno = 8667546394

console.log(Student)

Student.address.Country = "india"


// How to delete

delete Student.isPlayer

console.log(Student)

// Object Methods


let emp = {
    ename : "Santhosh" , 
    salary  : 20000 ,
    eid : 123 
}

// 1. Object.keys()

// this method is used to return all the keys in one array.

console.log(Object.keys(emp));
console.log(Object.keys(Student));

// 2. Object.values()

// this method is used to return all the vales in one array.

console.log(Object.values(emp));
console.log(Object.values(Student));


// 3.Object.entries()

// it will return one array inside that all the key value pairs will be stored in each sepaated array.

console.log(Object.entries(emp))
console.log(Object.entries(Student))


// 4.Object.freeze()

// it is used to make any object frozen, we can't add/modify/delete any element from the object

console.log(emp)

Object.freeze(emp)

console.log("after freeze")

emp.sal = 100000            //we can't modify

delete emp.sal                     //we can't delete

emp.location = 'chennai'                  //we can't add

console.log(emp)


// 5. Object.isFrozen()

// It will return true if the object is froxen it woll return false.


console.log(Object.isFrozen(emp))
console.log(Object.isFrozen(Student))

// 6. Object.seal()

// It is similar to freeze() method here can't addd or delete any property but we can modify the property.

let player = {
    name : "Raja" , 
    age : 50
}
console.log(player)

console.log('after seal')

Object.seal(player)

player.teamName = 'csk'           // adding not possible
delete player.name                          //delete not possible
player.age = 36                                    //modification is possible


// 7. Object.isSealed()

// itis used to check whether the given object is sealed or not.


console.log(Object.isSealed(player))        //true
console.log(Object.isSealed(emp))           //true
console.log(Object.isSealed(Student))       //false


// 8. Object.assign()

// it is used to combine two or more than two object and it will return one new object.

let obj1 = {
    name : 'pen' ,
    price : 50 
}
let obj2 = {
    color : "black",
    brand : "camlin"
}

let obj3 = Object.assign({},obj1,obj2)

console.log(obj1)
console.log(obj2)
console.log(obj3)


// 9. hasOwnProperty()

// it is used to know the given property is present or not
// if it is present it will return true else false.

console.log(player.hasOwnProperty("name"))
console.log(player.hasOwnProperty("salary"))


// 