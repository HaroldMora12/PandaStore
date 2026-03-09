let cart = JSON.parse(localStorage.getItem("cart")) || [];

const games = document.querySelectorAll(".game-card");
const btnVerMas = document.getElementById("verMasBtn");
const categoryButtons = document.querySelectorAll(".category-btn");

let expanded = false;
let categoriaActual = "all";


/* ================= UTIL ================= */

function normalizarPrecio(texto){
return parseInt(texto.replace("$","").replace(/\./g,""),10);
}

function yaEnCarrito(nombre){
return cart.some(item => item.nombre === nombre);
}


/* ================= CARRITO ================= */

function addToCart(nombre, precio, imagen, boton){

if(yaEnCarrito(nombre)){
sincronizarBotones();
return;
}

cart.push({nombre,precio,imagen});

localStorage.setItem("cart",JSON.stringify(cart));

updateCartUI();

sincronizarBotones();

if(boton){
boton.disabled = true;
boton.innerText = "✔";
}

}


/* ================= CONTADOR ================= */

function updateCartUI(){

const badge = document.getElementById("cart-count");

if(!badge) return;

badge.innerText = cart.length;

badge.style.display = cart.length > 0 ? "flex" : "none";

}


function goToCheckout(){
window.location.href = "checkout.html";
}


/* ================= SINCRONIZAR BOTONES ================= */

function sincronizarBotones(){

document.querySelectorAll(".game-card").forEach(card=>{

const btn = card.querySelector("button");

if(!btn) return;

const onclick = btn.getAttribute("onclick");

if(!onclick) return;

const nombre = onclick.split("'")[1];

if(yaEnCarrito(nombre)){

btn.disabled = true;
btn.innerText = "✔ Agregado";

}else{

btn.disabled = false;
btn.innerText = "🛒 Agregar al carrito";

}

});

}


/* ================= CATEGORÍAS ================= */

categoryButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

categoryButtons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

categoriaActual = btn.getAttribute("data-category");

expanded = false;

mostrarJuegos();

});

});


/* ================= MOSTRAR JUEGOS ================= */

function mostrarJuegos(){

let juegosFiltrados = [];

games.forEach(game=>{

if(categoriaActual === "all" || game.dataset.category === categoriaActual){
juegosFiltrados.push(game);
}

});

games.forEach(game=> game.style.display="none");


if(expanded){

juegosFiltrados.forEach(game=> game.style.display="block");

if(btnVerMas) btnVerMas.innerText="Ver menos";

}else{

juegosFiltrados.forEach((game,index)=>{

if(index < 4){
game.style.display="block";
}

});

if(btnVerMas) btnVerMas.innerText="Ver más";

}


if(btnVerMas){
btnVerMas.style.display = juegosFiltrados.length <= 4 ? "none" : "block";
}

}


/* ================= BOTÓN VER MÁS ================= */

if(btnVerMas){

btnVerMas.addEventListener("click",()=>{

expanded = !expanded;

mostrarJuegos();

});

}


/* ================= BUSCADOR ================= */

function toggleSearch(){

const popup = document.getElementById("searchPopup");

if(!popup) return;

if(popup.style.display === "block"){

popup.style.display = "none";

}else{

popup.style.display = "block";

document.getElementById("searchInput").focus();

}

}


function buscarJuego(){

const inputEl = document.getElementById("searchInput");
const results = document.getElementById("searchResults");

if(!inputEl || !results) return;

const input = inputEl.value.toLowerCase();

results.innerHTML="";

if(input==="") return;

games.forEach(game=>{

const nombre = game.querySelector("h3").innerText;
const precioTexto = game.querySelector("p").innerText;
const imagen = game.querySelector("img").src;

const precio = normalizarPrecio(precioTexto);

const enCarrito = yaEnCarrito(nombre);

if(nombre.toLowerCase().includes(input)){

const div=document.createElement("div");

div.classList.add("search-result");

div.innerHTML=`

<img src="${imagen}">

<div class="search-info">

<span class="search-title">${nombre}</span>
<span class="search-price">${precioTexto}</span>

</div>

<button class="search-add-btn">${enCarrito ? "✔" : "🛒"}</button>

`;

const boton=div.querySelector(".search-add-btn");

if(enCarrito){
boton.disabled=true;
}

boton.onclick=(e)=>{

e.stopPropagation();

addToCart(nombre,precio,imagen,boton);

};

div.onclick=()=>{

game.scrollIntoView({
behavior:"smooth",
block:"center"
});

document.getElementById("searchPopup").style.display="none";

};

results.appendChild(div);

}

});

}


/* ================= CERRAR BUSCADOR ================= */

document.addEventListener("click",(e)=>{

const popup=document.getElementById("searchPopup");
const lupa=document.querySelector(".search-btn");

if(!popup) return;

if(!popup.contains(e.target) && !lupa.contains(e.target)){
popup.style.display="none";
}

});


document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

const popup=document.getElementById("searchPopup");

if(popup){
popup.style.display="none";
}

}

});


/* ================= SLIDER BANNERS ================= */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function cambiarSlide(){

if(slides.length === 0) return;

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

slides[currentSlide].classList.add("active");

}

setInterval(cambiarSlide,4000);


/* ================= INIT ================= */

mostrarJuegos();
updateCartUI();
sincronizarBotones();