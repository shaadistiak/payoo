document.getElementById('btn-bonus').addEventListener('click',function(){

const cuponInput =document.getElementById('cupon-num')
const getCupon =cuponInput.value

const getAmount =document.getElementById('amount')

const Balance =Number (getAmount.innerText)

if(getCupon==='payoo1000'){

const NewBalance = Balance +1000;

getAmount.innerText =NewBalance;

alert("Congratulations You Have Received $1000 Bonus")


}

else{
alert("Invalid Cupon Code")
return;

}





} 

)