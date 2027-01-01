// setInterval(() => {
// let hours = new Date().getHours()
// let minutes = new Date().getMinutes()
// let seconds = new Date().getSeconds()


// let ampm = hours >= 12 ? "PM" : "AM";
// hours = hours % 12 || 12;
 
// hours = String(hours).padStart(2,"0")
// minutes = String(minutes).padStart(2,"0")
// seconds = String(seconds).padStart(2,"0")

//  document.getElementById('clock').textContent = hours + ":"
//   + minutes + ":"+seconds + " " + ampm
// }, 1000);


setInterval(() => {
let CurrentTime = new Date().toLocaleTimeString()
let CurrentDate = new Date().toDateString()

document.getElementById("CurrentDate").textContent = CurrentDate 
 document.getElementById('CurrentTime').textContent = CurrentTime

}, 1000);