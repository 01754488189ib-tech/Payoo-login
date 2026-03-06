
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}


function getBalance() {
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log("current balance", Number(balance));
    return Number(balance);
}

function setBalance(value){
    const balancElement = document.getElementById("balance");
    balancElement.innerText = value;
}

function showOnly(id){
    const addMoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout");
    const hictory = document.getElementById("hictory");
    
    addMoney.classList.add("hidden");
    cashout.classList.add("hidden");
    hictory.classList.add("hidden");

    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}