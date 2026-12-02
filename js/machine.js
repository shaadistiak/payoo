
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