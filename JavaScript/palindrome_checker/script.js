function yesorno(){
    let one = document.getElementById("inp1").value;
    let two = document.getElementById("inp2").value;

    let d = one.split("").sort().join("");
    let e = two.split("").sort().join("");

    let rr = document.getElementById("res");

    if(d===e){
        rr.innerHTML='yes';
    }

    else{
        rr.innerHTML='no';
    }

}