
document.getElementById('btn-withdraw').addEventListener('click', function(){

    const cashOutAmount = document.getElementById('cash-out-Amount');
    const OutAmount = Number(cashOutAmount.value);

    const AgentNum = document.getElementById('agent-num');
    const number = AgentNum.value;

    const Pin = document.getElementById('login-pin');
    const NewPin = Pin.value;

    const checkAmount = document.getElementById('amount');
    const balance = Number(checkAmount.innerText);

    const newBalance = balance - OutAmount;

    if(OutAmount <= 0 || OutAmount > balance){
        alert("Invalid Amount");
        return;
    }

    if(number.length != 11){
        alert("Invalid Agent Number");
        return;
    }

    if(NewPin === '2345'){

        setBalance(newBalance)

        alert("Cashout Successful");


const history =document.getElementById('history')

const newHistory =document.createElement('div')

newHistory.innerHTML =`

<div class="history-card p-5 bg-base-100 flex items-center gap-4">



        <img src="assets/opt-5.png" alt="Wallet" class="w-12 h-12 p-2">

        <div>
            <h3 class="font-bold">Bank Withdraw</h3>
            <p class="text-sm text-gray-500">Cashout successfull</p>
            <p class="text-xs text-gray-400">Cash out ${OutAmount} on 
            ${new Date()}</p>
        </div>


</div>

`;

history.appendChild(newHistory);


    }
    else{
        alert("Invalid Pin");
        return;
    }

});
