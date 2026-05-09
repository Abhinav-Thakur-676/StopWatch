let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let running = false;

const timeLabel = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function updateTime(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    timeLabel.innerText = `${h}:${m}:${s}`;
}

startBtn.addEventListener("click", function(){

    if(!running){

        timer = setInterval(updateTime, 1000);
        running = true;

        startBtn.innerText = "Stop";
        startBtn.classList.add("stop");

        lapBtn.innerText = "Lap";

    }else{

        clearInterval(timer);
        running = false;

        startBtn.innerText = "Start";
        startBtn.classList.remove("stop");

        lapBtn.innerText = "Reset";
    }

});

lapBtn.addEventListener("click", function(){

    if(running){

        const li = document.createElement("li");
        li.innerText = timeLabel.innerText;

        laps.prepend(li);

    }else{

        seconds = 0;
        minutes = 0;
        hours = 0;

        timeLabel.innerText = "00:00:00";

        laps.innerHTML = "";

        lapBtn.innerText = "Lap";
    }

});