
console.log('Machine added')


function getmachine(id){

const input =document.getElementById(id)

const value =input.value;

console.log(input,value)

return value;

}


function getBalance(){

const balanceEle =document.getElementById('amount')

const balance =balanceEle.innerText;
console.log(balance)
return Number(balance);

}

function setBalance(id){

const balanceElement =document.getElementById('amount')

balanceElement.innerText=value;

}


function showOnly(id){

const addMoney =document.getElementById('add-money')

const cashOut =document.getElementById('cashOut')

const transfer =document.getElementById('send-money')

const bonus =document.getElementById('get-bonus')

addMoney.classList.add('hidden')
cashOut.classList.add('hidden')
transfer.classList.add('hidden')
bonus.classList.add('hidden')

const selected =document.getElementById(id)
selected.classList.remove('hidden')


}