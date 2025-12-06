

// let getData = async () => {

//     // Step 1: Fetch data from the API
//     let f = await fetch("https://fakestoreapi.com/products")
//     console.log(f)   // Logs the raw Response object

//     // Step 2: Convert response to JSON
//     let data = await f.json()
//     console.log(data) // Logs the actual product data (array of objects)
// }


let getData = async()=>{
    try{
        let res = await fetch("https://fakestoreapi.com/products")

        console.log(res)
    }
    catch(err){
        console.log(err)
    }
}
