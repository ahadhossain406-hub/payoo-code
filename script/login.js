console.log("login functionality coming")

document.getElementById("login-btn").addEventListener("click", function(){
    // console.log("login button clicked")
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;
    console.log(contactNumber);
    //get the mobile number input
    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;
    console.log(pin);
    //get the pin input
    if(contactNumber == "01234567890" && pin =="1234"){
        alert("login successful");
        // window.location.replace("./home.html");
        window.location.assign("./home.html")
    }
    else{
        alert("login failed");
        return;
    }
    //match the pin and mobile number
});