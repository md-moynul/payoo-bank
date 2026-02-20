document.getElementById('btn-login').addEventListener('click',function(){
    const inputNumber = document.getElementById('input-number');
    const contactNumber =  inputNumber.value;
    // console.log(contactNumber);
    const inputPin = document.getElementById('input-pin');
    const pin  = inputPin.value;
    // console.log(pin)
    if (contactNumber == '01746568176' && pin == '4447'){
        alert('login successful');
        // window.location.replace("./home.html")
        window.location.assign("./home.html")
    }else{
        alert('login failed');
    }
})