// let a =[5,8,7,9];
// let copy = a[0]
// for(let i=1;i<a.length;i++)
// {
//     a[i-1]=a[i]
// }
// a[a.length-1]= copy
// console.log(a)

// let a1=[12,23,45,67,78]
// let n = a1.length-1
// let copy1 = a1[n]
// for(let i=n-1;i>=0;i--)
// {
//     a1[i+1]=a1[i]
// }

// a1[0]=copy1
// console.log(a1)

// // ! map()
// // It will return one new array.
// // In map fuction there are three parameter are in the map fuction.


// let arr = [10,90,30,40,50]
// arr.map((task,index,array)=>{

//     console.log(task,index,array)
// })

let arr2 =['html','css','js']

let subject = arr2.map((ele)=>{

    return ele.toUpperCase()
})
console.log(subject)

let num = arr2.map((ele)=>{

    return ele * 1
})
console.log(num)