document.getElementById('btn-add').addEventListener('click',function(){

console.log("Button Add clicked")


const getBank =document.getElementById('add-bank')

const AddBankInp =getBank.value

console.log(AddBankInp)

if(AddBankInp==='Select a bank'){

alert("Please select a bank")
return

}

const accNum =document.getElementById('bank-account')
const AccNum =accNum.value

if(AccNum.length!=11){

alert('Invalid Account Number!')

return
}

const addMoney =document.getElementById('add-amount')

const addedMoney =Number(addMoney.value)

const balance =document.getElementById('amount')

const Balance =Number(balance.innerText)

const NewBalance =Balance+addedMoney;


console.log(NewBalance)

const addPin =document.getElementById('Add-pin')

const PinAdd =addPin.value;

if(PinAdd==='2345'){

balance.innerText =NewBalance;

alert(`Balance is updated from ${AddBankInp} at ${new Date()}`)

const history =document.getElementById('history')

const newHistory =document.createElement('div')

newHistory.innerHTML =`

<div class="history-card p-5 bg-base-100 flex items-center gap-4">



        <img src="assets/opt-5.png" alt="Wallet" class="w-12 h-12 p-2">

        <div>
            <h3 class="font-bold">Bank Deposit</h3>
            <p class="text-sm text-gray-500">Balance added successfully</p>
            <p class="text-xs text-gray-400">${new Date()}</p>
        </div>


</div>

`;

history.appendChild(newHistory);


}
else{

alert("Invalid Pin")
return

}


})