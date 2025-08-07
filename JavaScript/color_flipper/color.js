const button = document.getElementById("btn");
const color = document.getElementById("color");
const wrap = document.getElementById("wrapper");
const cont = document.getElementById("container");

button.addEventListener("click",changecolour)

function changecolour(){
    let a = Math.random() * 16777215;
    let b = Math.floor(a)
    let c = "#"+b.toString(16)
    button.style.color = c;
    color.textContent = c;
    cont.style.backgroundColor = cont;
    // wrap.style.backgroundColor = c;
}

