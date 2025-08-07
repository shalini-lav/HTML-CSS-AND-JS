function convert(){
    let cmval = Number(document.getElementById("input").value);

    let ans = cmval * 0.393701;

    let res = document.getElementById("result");

    result.innerHTML = ans.toFixed(2) + " inches";

}


function converttofa(){
    let celval = Number(document.getElementById("input").value);

    let ans = celval * 9/5 + 32;

    let res = document.getElementById("result");

    result.innerHTML = ans.toFixed(2) + "° fahrenheit";
}


function converttoc(){

    let faval = Number(document.getElementById("input").value);

    let ans = (32 * faval - 32) * 5/9;

    let res = document.getElementById("result");

    result.innerHTML = ans.toFixed(2) + "° celsius";

}

function converttocm() {
  let cmval = Number(document.getElementById("input").value);

  let ans = cmval * 2.54;

  let res = document.getElementById("result");

  result.innerHTML = ans.toFixed(2) + " cm";
}
