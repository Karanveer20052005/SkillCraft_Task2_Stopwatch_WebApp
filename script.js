let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");

function updateDisplay(){

    let h = String(hours).padStart(2,"0");
    let m = String(minutes).padStart(2,"0");
    let s = String(seconds).padStart(2,"0");
    let ms = String(milliseconds).padStart(3,"0");

    display.innerText = `${h}:${m}:${s}:${ms}`;
}

function stopwatch(){

    milliseconds += 10;

    if(milliseconds >= 1000){
        milliseconds = 0;
        seconds++;
    }

    if(seconds >= 60){
        seconds = 0;
        minutes++;
    }

    if(minutes >= 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

function startTimer(){

    if(timer !== null) return;

    timer = setInterval(stopwatch,10);
}

function pauseTimer(){

    clearInterval(timer);
    timer = null;
}

function resetTimer(){

    clearInterval(timer);

    timer = null;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    document.getElementById("laps").innerHTML = "";
}

function lapTimer(){

    if(timer === null) return;

    const laps = document.getElementById("laps");

    const li = document.createElement("li");

    li.innerText =
        `Lap ${laps.children.length + 1} ➜ ${display.innerText}`;

    laps.prepend(li);
}

updateDisplay();