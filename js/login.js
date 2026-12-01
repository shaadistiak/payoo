console.log('It is working')


document.getElementById('login-btn').addEventListener('click',function(){

const valuePhone =document.getElementById('login-number')

const storePhone =valuePhone.value;

console.log(storePhone);

const valPin =document.getElementById('login-pin')

const storePin = valPin.value;

console.log(storePin)

if(storePhone=='01734521901'&& storePin=='2345'){

alert("Login Successful")
window.location.assign('/home.html');

}
else{
alert("Login Failed")
return;
}



})