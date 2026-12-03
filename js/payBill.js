document.getElementById('btn-bill').addEventListener('click',function(){


const addBill =document.getElementById('add-bill')

const seeBill =addBill.value

console.log(seeBill)

if(seeBill==='Select bill'){

alert('Selct the bill to pay')
return;

}

const getAccNum =document.getElementById('bill-account')
const seeAccVal =getAccNum.value

if(seeAccVal.length!=11){

alert('Invalid Account Number')
return;

}

const getBalance =document.getElementById('amount')
const Balance =Number(getBalance.innerText) 

const putAmount =document.getElementById('bill-amount')
const billAmount =Number(putAmount.value)

const newBalance =Balance - billAmount

if(billAmount<=0 || billAmount>Balance){

alert('Invlaid Amount')
return

}

const getPin =document.getElementById('bill-pin')
const Pin =getPin.value

if(Pin==='2345'){

alert('Bill Payed Successfully')

getBalance.innerText =newBalance


const history =document.getElementById('history')

const newHistory =document.createElement('div')

newHistory.innerHTML =`

<div class="history-card p-5 bg-base-100 flex items-center gap-4">



        <img src="assets/opt-5.png" alt="Wallet" class="w-12 h-12 p-2">

        <div>
            <h3 class="font-bold">Bill Payed</h3>
            <p class="text-sm text-gray-500">Cashout successfull</p>
            <p class="text-xs text-gray-400">${seeBill} payed ${billAmount}Taka on 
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