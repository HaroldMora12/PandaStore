let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-items")
const totalPrice = document.getElementById("total-price")


function cargarCarrito(){

container.innerHTML=""

if(cart.length===0){

container.innerHTML=`
<div class="empty">
🛒 Tu carrito está vacío
</div>
`

totalPrice.innerText="$0"

return
}

let total=0

cart.forEach((item,index)=>{

total+=item.precio

let div=document.createElement("div")

div.classList.add("cart-item")

div.innerHTML=`

<div class="cart-info">

<img src="${item.imagen}">

<div>

<div class="cart-name">${item.nombre}</div>
<div class="cart-price">$${item.precio.toLocaleString()}</div>

</div>

</div>

<button class="delete-btn" onclick="eliminarJuego(${index})">
X
</button>

`

container.appendChild(div)

})

totalPrice.innerText="$"+total.toLocaleString()

}



function eliminarJuego(index){

let items=document.querySelectorAll(".cart-item")

items[index].classList.add("removing")

setTimeout(()=>{

cart.splice(index,1)

localStorage.setItem("cart",JSON.stringify(cart))

cargarCarrito()

},300)

}



function vaciarCarrito(){

cart=[]

localStorage.setItem("cart","[]")

cargarCarrito()

}



function finalizarCompra(){

if(cart.length===0){

alert("Tu carrito está vacío")

return

}

alert("🎉 Compra realizada con éxito , GRACIAS POR TU COMPRA :)")

cart=[]

localStorage.setItem("cart","[]")

cargarCarrito()

}



function volverTienda(){
window.location.href="index.html"
}



cargarCarrito()