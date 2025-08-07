let hour = document.getElementById("hh");
let min = document.getElementById("mm");
let sec = document.getElementById("ss");
let millisec = document.getElementById("ms");

let ms = 0,
  s = 0,
  m = 0,
  h = 0;
let interval;


function display(){
  ms+= 10;
  if(ms>=1000){
    ms=0;
    s++;
  }

  if(s >= 60){
    s= 0;
    m++;
  }

  if(m >= 60){
    m=0;
    h++;
  }

  hour.innerHTML = String(h).padStart(2,'0');
  min.innerHTML = String(m).padStart(2, "0");
  sec.innerHTML = String(s).padStart(2, "0");
  millisec.innerHTML = String(ms/10).padStart(2, "0");
}

function start(){
  if(interval) return interval;
  interval=setInterval(display,10);
}

function reset(){
  hour == min== sec== millisec == "00";
}

function stop(){
  clearInterval(interval);
  interval = null;

}
