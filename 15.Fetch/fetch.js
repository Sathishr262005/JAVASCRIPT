// ! step 1 : fetc the data
            // it  will return promise

//  ! step 2  : handle the promise

//  ! Step 3: convert response to json

//  ! step 4: handle the promise


let fetchdata = fetch("https://fakestoreapi.com/products")
console.log(fetchdata);

fetchdata
.then((data)=>{
    console.log(data)

    let jsondata = data.json()
    console.log(jsondata)

    jsondata.then((data)=>{
        console.log(data)
    })
    .catch((err)=>{
        console.log(err)
    })
.catch((err)=>{
    console.log(err)
})
})
