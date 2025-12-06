let Timer=()=>{
    let d = new Date()

    let Time = d.toLocaleTimeString()
    // console.log(Time)

    let div = document.querySelector(".inner")
    div.innerHTML =`<h1>${Time}</h1>`
}
Timer()
setInterval(Timer,1000)


// math Object

console.log(Math.max(20,30,40))
console.log(Math.min(30,20,50))


console.log(Math.sqrt(16))
console.log(Math.sqrt(48))


console.log(Math.floor(5.99999999))
console.log(Math.floor(5.1))


console.log(Math.ceil(5.9999))
console.log(Math.ceil(4.1))

let otp = Math.floor(100000 + Math.random()* 900000)
console.log("Your OTP is :",otp)