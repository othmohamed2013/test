let start = document.getElementById("startBtn");
let stop = document.getElementById("stopBtn");
let counter = document.getElementById("counter");
let status = document.getElementById("status");
let timer2;
alert("no");

stop.addEventListener("click", function () {
    clearInterval(timer2);
    status.innerHTML = "timer stopped";
})

start.addEventListener("click", function () {
    let counter2 = 0;
    timer2 = setInterval(function () {
        counter2++
        counter.innerHTML = counter2;
    }, 1000)
    status.innerHTML = "timer started";
})

