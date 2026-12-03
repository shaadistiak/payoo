document.getElementById('btn-transfer').addEventListener('click',function(){


const accNum =document.getElementById('acco-num')
const AccNum =accNum.value

if(AccNum.length!=11){

alert('Invalid Account Number')
return

}

const sendAmount = document.getElementById('transfer-Amount')

const sendMoney =Number(sendAmount.value)

const balance =document.getElementById('amount')

const Balance =Number(balance.innerText)

const NewBalance =Balance - sendMoney

if(sendMoney<=0 || sendMoney>Balance){

alert("Invalid Amount")
return


}


const getPin =document.getElementById('transfer-pin')

const Pin =getPin.value

if(Pin==='2345'){

    balance.innerText=NewBalance;

alert('Transfer Successful')


const history =document.getElementById('history')

const newHistory =document.createElement('div')

newHistory.innerHTML =`

<div class="history-card p-5 bg-base-100 flex items-center gap-4">



        <img src="assets/opt-5.png" alt="Wallet" class="w-12 h-12 p-2">

        <div>
            <h3 class="font-bold">Transfer Money</h3>
            <p class="text-sm text-gray-500">Transfer successfull</p>
            <p class="text-xs text-gray-400">Cash out ${sendMoney} Taka on 
            ${new Date()}</p>
        </div>


</div>

`;

history.appendChild(newHistory);



}

else{


alert('Invalid Pin')
return

}



})