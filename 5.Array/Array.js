
// How to declare array ?

let arr = [30,,'html',true,undefined]

console.log(arr)

// How to know the length of the array

console.log(arr.length)

// Methods

// ! 1. Push()

//  THis method is used to add any element at the end of the array.
// It will return the length of the modified array.


let num = [10,20,30]
let a = num.push(40)

console.log(a)
console.log(num)


// ! 2.pop()

// it is used to remove the last element for the array.
// it will return the removed element.

let tokens = ['keywords','identifier','saparators','operator','literals']

tokens.pop()

console.log(tokens)

// !  3.unShift() 

//  THis method is used to add any element at the start of the array.
// It will return the length of the modified array.

let players = ['rohit','virat','iyar'];

players.unshift('gill')

console.log(players)

// ! 4. Shift()

// it is used to remove the first element for the array.
// it will return the removed element.

let cricketer = ['dipti','smriti','harmaan']

cricketer.shift()

console.log(cricketer)

// ! 5. indexOf()

// it is used to know the index of the given element in the aray.
// if the element is not present it will return -1.

let subject = ['html','css','js','java','python']
console.log(subject.indexOf('css'))

// ! 6.concat()

// it is used to combine two or more than two arrays and it will return one new array.

let trainers = ['tabrez','pranav','nikhil','gaurav','vingesh']

console.log(subject.concat(trainers))

// ! 7. includes

// it willretuen true if the element is present in the array else it will retuen false.

console.log(trainers.includes('santanu'))
console.log(trainers.includes('tabrez'))

// 8. join()

// it is used to convert any array into string.

let characters = ['h','e','l','l','o']

console.log(characters.join(""))

let arr1 = [5,6,20,100,500]
let flag= true
for(let i=1;i<=arr1.length;i++)

if(arr1[i-1]>arr[i])
{
    flag=false
    break;
}
if(flag==true)
    console.log("Sorted")
else
    console.log("not sorted")