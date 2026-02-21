document.getElementById("cashout-btn").addEventListener("click", function(){
    const cashoutNumber = getValueFromInput("cashout-number");
    if(cashoutNumber.length !=11){
        alert("invalid number");
        return;
    }
    const cashoutAmount = getValueFromInput("cashout-amount");
    // const balanceElement = document.getElementById("balance");
    // const balance = balanceElement.innerText;
    const currentBalance = getBalance();


    const newBalance = currentBalance - Number(cashoutAmount);
    console.log(newBalance);
    if(newBalance <0){
        alert("invalid amount");
        return;
    }

    const pin = getValueFromInput("cashout-pin");
    if(pin === "1234"){
        alert("Cashout successful");
        setBalance(newBalance);
    }
    else{
        alert("invalid pin");
        return;
    }
})








// document.getElementById("cashout-btn").addEventListener("click", function(){
//     const cashoutNumberInput = document.getElementById("cashout-number");
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);
//     if(cashoutNumber.length != 11){
//         alert("Invalid Agent Number");
//         return;
//     }

// const cashoutAmountInput = document.getElementById("cashout-amount");
// const cashoutAmount =cashoutAmountInput.value;
// console.log(cashoutAmount);

// const bananceElement = document.getElementById("balance");
// const balance = bananceElement;innerText;
// console.log(balance);

// const newBalance = Number(balance) - Number(cashoutAmount);
// console.log("new balance", newBalance);

// if(newBalance < 0){
//     alert("Invalid Amount");
//     return;
// }

// const cashoutPinInput = document.getElementById("cashout-pin");
// const pin = cashoutPinInput.value;
// if(pin === "1234"){
//     alert("cashout successful");
//     console.log("new balance", newBalance);
//     bananceElement.innerText = newBalance;
// }
// else{
//     alert("invalid pin");
//     return;
// }
// });

