function displayTime(){
    let dateTime = new Date();
    let hour = dateTime.getHours();
    let min = dateTime.getMinutes();
    let sec = dateTime.getSeconds();

    if(hour > 12){
        document.getElementById("ampm").innerHTML = "PM";
    }

    document.getElementById("hr").innerHTML = zero(hour);
    document.getElementById("mm").innerHTML = zero(min);
    document.getElementById("ss").innerHTML = zero(sec);
}


function zero(num){
    return num<10? "0"+num:num;
}

setInterval(displayTime,500);