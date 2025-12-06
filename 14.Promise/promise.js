

// Promise is one javascript object, it is used  to handle the anynchronized operation.

// by using new keyword we can create promise.

// promise tasks one callback function, inside the callback function it can take two parameters [ resolve and reject ]

// for handling the resolve we need  .then()block and for handling the reject we need   .catch() block.

// promise having 3 states. [pending,fulfilled, rejected]

// .finally () block will execute everyone.




let p = new Promise((reslove, reject)=>{
     let task = false

     if(task)
     {
        reslove("I am going to do the task")
     }
     else{
        reject("I am not going to do the task")
     }
})
p
.then((result)=>{
    console.log(result)
})
p
.catch((data)=>{
    console.log(data)
})
p.finally(
    console.log("Promise Completed")
)