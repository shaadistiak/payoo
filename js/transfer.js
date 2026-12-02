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


}



})