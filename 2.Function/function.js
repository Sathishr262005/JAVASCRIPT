

// How to create function

// 1. Name function 

function add()
{
    console.log(2+10)

}
add()


// function with parameter

function sub(a,b)
{
    console.log(a+b)
}
sub(2,5)
sub(3,7)

// function with return statement

function multiply(a , b)
{
    return a * b;

}
let res= multiply(10 , 3)
console.log(res)

// 2. Anonymous function

let display = function()
{
    console.log("I am display function")

}
display()


// swap two numbers without using third variable

let Swap = function(a,b)
{
    console.log("before swap")
    console.log(a,b)
    // a=a+b
    // b=a-b
    // a=a-b

    a = a + b - ( b = a )  //formal
    console.log("after swap")
    console.log(a,b)
}
Swap(10,20)

// Count the digit of a number 

let num=1234545678;
let count =0;
    while(num>0)
    {
        num =Math.floor(num/10);
        count++;
    }
console.log(count);

// 4. Arrow Function


let wise = (username)=>{
    console.log("Good Morning")
    
}
wise()
wise()

// Reverse one number using the parameter

let reverse =(num)=>{

    let rev=0;
    while(num > 0)
    {
        let d = num % 10;
        console.log(d)
        rev = rev *10 + d;
        num = Math.floor (num / 10)
    }
    console.log(rev)
}
reverse(1234)

// 5. Nexted function.

let outer=()=>{

    let num1=40;
    console.log(`I am outer Function... num1 value is : ${num1}` )

    let inner = ()=>{
        console.log("I am Second function")
    }
    inner()
}
outer()

let myname = "Sathish"
console.log(`hello everyone my name is :${myname}`)

// Lexical Scopping


//In nested function can access all the properties of outer function but the outer function can not access the properties of inner function,this is called lexical Scopping.


 let parent = ()=>{
    let bike="Hero";
    let child=()=>
    {
        let mobile="S24"
        console.log(bike)
        
    }
    child()
 }
 parent()