// For loop

let player = ["rohit","virat","raina","rahul","dhoni"];

for (let i=0;i<player.length;i++)
{
    console.log(player[i]);
}

// while loop

let num = 10;

while(num<=15)
{
    console.log(num);
    num++;
}

// for in loop , for of loop


// for in loop

// for in loop is used to traverse and it will take the index.

let sub = ["java","sql","js","html","css"];

for(let i in sub)
{
    console.log(i , sub[i])
}

let obj = {
    name : "Sathish",
    age : 20,
    Dept : 10
}

for(let i in obj)
{
    console.log(i)
}

for (let i in obj)
{
    console.log(obj[i])
}

// for of loop

// for of loop is used to traverse and it will take the values.

let sub1 = ["java","sql","js","html","css"];

for(let i of sub1)
{
    console.log(i)
}


// for of loop is not possible for object.

// for in ---------array--------->index
// for in ---------array--------->key

// for(let i in arrayname)
// {
//     comsole.log(i,arrayname)
// }
// for(let key in objectname)
// {
//     console.log(key, objectname[key])
// }

// // for of loop
//  for (let ele of arrayname)
//  {
//     console.log(ele)
//  }