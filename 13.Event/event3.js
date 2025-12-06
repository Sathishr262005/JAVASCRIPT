

let subject = ['html','css','js','react','Node.js','python','django','java']

subject.map((ele)=>{
    let ol = document.querySelector("ol")
    console.log(ele)
    let li = document.createElement("li")
    li.innerText = ele;
    ol.append(li);
})


subject.map((ele)=>{
    let main = document.querySelector("main")
    console.log(ele)
    let div = document.createElement("div")
    div.innerHTML = `<h2>${ele}</h2>`
    main.append(div);
})


// const players = [
//   {
//     name: "Rohit Sharma",
//     role: "Batsman",
//     battingStyle: "Right-hand bat",
//     bowlingStyle: "Right-arm offbreak",
//     stats: {
//       matches: 262,
//       runs: 10600,
//       average: 49.0
//     }
//   },
//   {
//     name: "Virat Kohli",
//     role: "Batsman",
//     battingStyle: "Right-hand bat",
//     bowlingStyle: "Right-arm medium",
//     stats: {
//       matches: 292,
//       runs: 13000,
//       average: 58.0
//     }
//   },
//   {
//     name: "Hardik Pandya",
//     role: "All-rounder",
//     battingStyle: "Right-hand bat",
//     bowlingStyle: "Right-arm fast-medium",
//     stats: {
//       matches: 125,
//       runs: 1800,
//       wickets: 80
//     }
//   },
//   {
//     name: "Ravindra Jadeja",
//     role: "All-rounder",
//     battingStyle: "Left-hand bat",
//     bowlingStyle: "Left-arm spin",
//     stats: {
//       matches: 200,
//       runs: 2600,
//       wickets: 230
//     }
//   }
// ];
