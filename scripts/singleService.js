import { redirectLogin } from './authGuard.js'

redirectLogin()

const params = new URLSearchParams(location.search)
// location.search es la ruta en la que
// te encuentras actualmente

const id = params.get('id')

const llenarDato = (id, content) => {
    document.getElementById(id).textContent = content
}


let nuevoArray = []
fetch("../scripts/servicios.json")
        .then(response => response.json())
        .then(productos => {     
                productos.forEach(producto => {

                //Nombres del JSON
                    if (producto.id == id) {
                        nuevoArray.push(producto.id)
                        nuevoArray.push(producto.nombre)
                        nuevoArray.push(producto.categoria)
                        nuevoArray.push(producto.precio)
                        nuevoArray.push(producto.stock)
                        nuevoArray.push(producto.imagenUrl)                     

                    }                
                    
             }
            
            );      //Nombres del service.html
                     llenarDato('productName', nuevoArray[1])
                     llenarDato('category', nuevoArray[2])
                     llenarDato('price', nuevoArray[3])
                     llenarDato('stock', nuevoArray[4])
                     //llenarDato('', nuevoArray[5])
                     document.getElementById('productImage').src = "../"+nuevoArray[5]
                   
})                
.catch(error => {
            console.error("Error:", error);
            alert("No se pudo cargar el archivo JSON");
        });
