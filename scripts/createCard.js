export function createCard(product) {
    const card = document.createElement('div')

    // Contenido del card
    //card.style.display = "flex";
    
    const img = document.createElement('img')

    img.style.width = '160px'
    img.style.height = '160px'
    img.style.padding = '10px 20px'
    img.src = product.imagenUrl
    
    const productName = document.createElement('a')
    const nuevoParrafo = document.createElement('p')
    
    productName.textContent = product.nombre

    //productName.textContent = product.precio    
    productName.href ="./pages/service.html?id=" + product.id
    //console.log("PDT="+product.id)

    // agregando todos los hijos al card
    card.appendChild(img)
    card.appendChild(nuevoParrafo)
    card.appendChild(productName)

    document.querySelector('body').appendChild(card)
}