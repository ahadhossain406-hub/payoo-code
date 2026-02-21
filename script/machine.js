console.log("Machine Array");

//machine id--> input value
function getValueFromInput(id){
    const input= document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}

function getBalance(){
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log("current balance",Number(balance));
    return Number(balance);
}

function setBalance (value){
    const balanceElement =document.getElementById("balance");
    balanceElement.innerText=value;
}

//------> Important <------
////very very important for hide and show the add money, cash out form...aki vabe send money o onnano button er jonnow kora jabe tar jonno machine a akta function bante hone jeta dara sob gula class hidden hobe id diya ,,,hidden thaklew na thaklew tarpor onclick diya function take oi button er moddhe call kore jetake dekhte chacchi oitar je form er section banaisi oitar je id oita diya call korle sob class hide hobe but just jetai click kora hoise oit a show korbe mne oitar form ta ar aita  on clik er jonno hobe jetai mouse diye click korbo rki oitai

function showOnly(id){
    const addmoney= document.getElementById("add-money");
    const cashout= document.getElementById("cashout");

    addmoney.classList.add("hidden");
    cashout.classList.add("hidden");

    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}