 document.getElementById("cashout-btn").addEventListener("click", function (){

    const cashoutNmber = getValueFromInput("cashout-number");
    if (cashoutNmber.length != 11){
        alert("invalid Nmber");
        return;
    }

    const cashoutAmount = getValueFromInput("cashout-amount");

    const currentBalance = getBalance();


    const newBalance= currentBalance - Number(cashoutAmount);
    console.log(newBalance)
    if (newBalance < 0){
        alert("Invalid Amount");
        return;
    }


    const Pin = getValueFromInput("cashout-pin");
    if (Pin === "1234") {
        alert("cashout successful")
        setBalance(newBalance);

        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML=`
        <div class="transaction-card p-5 bg-base-100">
        Cashout ${cashoutAmount} TAKA Success to ${cashoutNmber} , at ${new Date()}                
        </div>
        `;

        history.append(newHistory);
    }

    else{
        alert("invalid pin");
        return;
    }
    

 });



// document.getElementById("cashout-btn").addEventListener("click", function () {
//     const cashoutNmberInput = document.getElementById("cashout-number");
//     const cashoutNmber = cashoutNmberInput.value;
//     if(cashoutNmber.length !=11){
//         alert("Invalid Agent Number");
//         return;
//     }

//     const cashoutAmountInput = document.getElementById("cashout-amount");
//     const cashouAmount = cashoutAmountInput.value;
   

//     const balanceElement = document.getElementById("balance")
//     const balance=balanceElement.innerText;
    

//     const newBalance= Number(balance) - Number(cashouAmount);

//     if (newBalance < 0){
//         alert("Invalid Amount");
//         return;
//     }
    

//     const cashoutPinInput = document.getElementById("cashout-pin");
//     const pin = cashoutPinInput.value;
//     if (pin === "1234") {
//         alert("cashout successful")
//         console.log("New balance", newBalance);
//         balanceElement.innerText = newBalance;
//     }

//     else{
//         alert("invalid pin");
//         return;
//     }

    
// })