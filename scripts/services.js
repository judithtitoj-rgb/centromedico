

import { logout, redirectLogin } from './authGuard.js'
import { createCard } from './createCard.js'

redirectLogin()

const logoutBtn = document.getElementById('logout')
logoutBtn.addEventListener('click', logout)

//fetch("./scripts/servicios.json")
fetch("./scripts/servicios.json")
        .then(response => response.json())
        .then(productos => {     
                productos.forEach(producto => {
                    createCard(producto)
             });   

})                
.catch(error => {
            console.error("Error:", error);
            alert("No se pudo cargar el archivo JSON");
        });



