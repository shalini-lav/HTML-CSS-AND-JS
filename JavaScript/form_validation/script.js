let form = document.querySelector('#form');
let email = document.querySelector("#email");
let username = document.querySelector("#username");
let pass = document.querySelector("#password");
let cpass = document.querySelector("#confirm_password");

form.addEventListener('submit',(e) => {
    if(!validateInput()){
        e.preventDefault();
    }
})

function validateInput(){
    let success = true;
    const emailval = email.value.trim();
    const usernameval = username.value.trim();
    const passval = pass.value.trim();
    const cpassval = cpass.value.trim();
    
    if(emailval === ''){
        success = false
        setError (email,'Email is required')

    }
    else if(!checkemail(emailval)){
        success = false;
        setError(email, "Email is not in the correct format");
    }

    else{
        setSuccess(email);
    }

    if(usernameval === ''){
        success = false;
        setError(username, "Username is required");

    }

    else{
        setSuccess(username);

    }

    if(passval === ''){
        success = false;
        setError(pass, "password is required");

    }
    else if(passval.length < 8){
        success = false;
        setError(pass, "password should be greater tha 8 character");
    }

    else{
         setSuccess(pass);

    }

    if (cpassval === "") {
      success = false;
      setError(cpass, "password is required");
    } else if (cpassval != passval) {
      success = false;
      setError(cpass, "Mismatched password");
    } else {
      setSuccess(cpass);
    }

    return success;
}

function setError(val,message){
    const inpgrp = val.parentElement;
    const err = inpgrp.querySelector('.error');

    err.innerText = message;
    inpgrp.classList.add('error');
    inpgrp.classList.remove("success");


}

function setSuccess(val){
     const inpgrp = val.parentElement;
     const err = inpgrp.querySelector(".error");

     err.innerText = ' ';
     inpgrp.classList.add("success");
     inpgrp.classList.remove("error");

}

function checkemail(email){
    return String(email).toLowerCase().match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );

}