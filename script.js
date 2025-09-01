let start = document.getElementById("play");
let stop = document.getElementById("pause");
let reset = document.getElementById("reset");
let display = document.getElementById("display");
let [miliseconds,seconds,minutes,hours] = [0,0,0,0];
let timer = null;
function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = miliseconds < 10 ? "0" + miliseconds : miliseconds;
    display.innerHTML = `${h}:${m}:${s}.<span>${ms}</span>`;
}

let stopwatch = ()=>{
    miliseconds+=1;
    if (miliseconds===100) {
        seconds+=1;
        miliseconds=0;
    }
    if (seconds===60) {
        minutes+=1;
        seconds=0;
    }
    if (minutes===60) {
        hours+=1
        minutes=0;
    }
    updateDisplay();
}

start.addEventListener("click" , ()=>{
        if(timer!=null) return;
        timer = setInterval(stopwatch,10);
        stop.style.display="inline-block";
        start.style.display="none";
});

reset.addEventListener("click",()=>{
    clearInterval(timer);
    timer=null;
    [miliseconds,seconds,minutes,hours] = [0,0,0,0];
    updateDisplay();
    stop.style.display="none";
    start.style.display="inline-block";
});

stop.addEventListener("click",()=>{
    clearInterval(timer);
    timer=null;
    start.style.display="inline-block";
    stop.style.display="none";
});

updateDisplay();