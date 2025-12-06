
// Event Handler :

let display = ()=>{

    let h2 =document.querySelector("h2")

    h2.style.display = "block"
    h2.style.color = "black"
    h2.style.backgroundColor = "white"

    // alert("hello, how are you ?")


}

let hide = ()=>{

    let h2 = document.querySelector("h2")

    h2.style.display = "none"
}

let show = ()=>{

    let h2 = document.querySelector("h2")

    h2.style.display = "block"
    h2.style.background = "pink"
    h2.style.color = "white"

}
let count = 0
let increase = ()=>{
   
    count = count+1

    let h3 = document.querySelector("h3")

    h3.innerText= count
    console.log("increasing...",count)
}

let descrease = ()=>{
   
    count = count - 1

    let h3 = document.querySelector("h3")

    h3.innerText= count
    console.log("descreasing...",count)
}
let reset = () =>{
    count = 0;
    let h3 = document.querySelector("h3")

    h3.innerText =count;
    console.log("Reseted",count)
}

let addRed = ()=>{
    document.body.style.backgroundColor ="Red"
    // let change = document.querySelector("body")
    // change.style.backgroundColor ="Red"
}
let addWhite = ()=>{
    document.body.style.backgroundColor = "White"
    document.body.style.color = "black"
}
let addBlack = ()=>{
    document.body.style.backgroundColor = "Black"
    document.body.style.color = "White"
}
let addGreen = ()=>{
    document.body.style.backgroundColor = "Green"
    document.body.style.color = "White"
}


let changecolor1 = ()=>{
    let box1 = document.querySelector(".color")
    box1.style.background = "Blue"
}
let changecolor2 = ()=>{
    let box1 = document.querySelector(".color")
    box1.style.background = "red"
}


// addEventListener

let btn1 = document.querySelector(".btn1")

btn1.addEventListener("click",()=>{
    console.log("I am f1 and f2")
})

let btn = document.querySelector(".btn")

btn.addEventListener("click",()=>{
    console.log("I am F1")
})

btn.addEventListener("click",()=>{
    console.log("I am F2")
})



let box3 = document.querySelector(".circle")
let value = 0;
box3.addEventListener("mousemove",()=>{
    value = value +1
    let h1 =document.querySelector(".circle")

    h1.innerText = value
    console.log(value)
})
box3.addEventListener("mouseleave",()=>{
    value = 0
    let h1 =document.querySelector(".circle")

    h1.innerText = value
    console.log(value)
})

// Keyboard Event

let input = documrnt.querySelector("input")

input.addEventListener("keypress",()=>{
    console.log("Key is pressed")
})
input.addEventListener("key")