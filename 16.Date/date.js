

let now = new Date();

console.log(now)

console.log("hour is :",now.getHours())
console.log("minutes is :",now.getMinutes())
console.log("Second is :",now.getSeconds())
console.log("miiseconds :",now.getMilliseconds())

console.log("year is :",now.getFullYear())
console.log("Today Date is :",now.getDate())

let months = ["Jan","Feb","Mar","Apr","May","jun","jul","Aug","Sep","Oct","Nov","Dec"]

console.log("Month is :",now.getMonth())
console.log("Month is :" ,months[now.getMonth()])

let Days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]

console.log("Day is :",now.getDay())
console.log(Days[now.getDay()])

console.log(now.toLocaleDateString())
console.log(now.toLocaleTimeString())