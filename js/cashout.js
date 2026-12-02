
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

    }
    else{
        alert("Invalid Pin");
        return;
    }

});
