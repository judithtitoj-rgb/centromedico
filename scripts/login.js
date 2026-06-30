import { redirectProducts } from "./authGuard.js"

redirectProducts();

const userInput = document.getElementById('user')
const passwordInput = document.querySelector('#password')
const loginBtn = document.getElementById('login')

loginBtn.addEventListener('click',  () => {
/*console.log(userInput.value)
console.log(passwordInput.value)*/

 fetch('https://dummyjson.com/auth/login', {
 //fetch('./login.json', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    
    username: userInput.value,
    password: passwordInput.value,
    expiresInMins: 30 // optional, defaults to 60
  })
  //, credentials: 'include' // Include cookies (e.g., accessToken) in the request
}).then(res => res.json()).then(data  => { 
    //console.log(data)
    if(data.message){
        document.getElementById('wrongMessage').textContent = data.message
    }else{
        localStorage.setItem("token", data.accessToken);
        document.getElementById('wrongMessage').textContent='';
        redirectProducts();
    }
    

    })

//.then(console.log);

});   



