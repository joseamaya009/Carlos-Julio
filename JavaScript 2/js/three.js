// 7
let botones = document.querySelectorAll(".op");

botones.forEach(function(btn){

btn.addEventListener("click", function(){

let a = Number(document.getElementById("n1").value);
let b = Number(document.getElementById("n2").value);

let op = btn.getAttribute("data-op");

let resultado;

if(op == "+") resultado = a + b;
if(op == "-") resultado = a - b;
if(op == "*") resultado = a * b;
if(op == "/") resultado = a / b;

document.getElementById("resultado").textContent = "Resultado: " + resultado;

});
});

// 8
const btnAgregar = document.getElementById("btnAgregar");
const itemInput = document.getElementById("itemInput");
const lista = document.getElementById("lista");

btnAgregar.addEventListener("click", function(){
    const texto = itemInput.value.trim();
    if(texto === "") return; // Evitar agregar elementos vacíos
    const li = document.createElement("li");
    li.innerText = texto;
    lista.appendChild(li);
    itemInput.value = ""; // Limpiar el campo de entrada
    li.innerHTML += ' <button class="eliminar">Eliminar</button>';
    const btnEliminar = li.querySelector(".eliminar");
    btnEliminar.addEventListener("click", function(){
        lista.removeChild(li);
    });
});

// 9
const btnIniciar = document.getElementById("btnIniciar");
const tiempoRestante = document.getElementById("tiempoRestante");
const btnDetener = document.getElementById("btnDetener");
const btnReiniciar = document.getElementById("btnReiniciar");
let interval = null;

btnIniciar.addEventListener("click", function(){
    let segundos = Number(document.getElementById("segundos").value);
    if(interval == null){
        if(isNaN(segundos) || segundos <= 0) return;
        tiempoRestante.textContent = "Tiempo restante: " + segundos + " segundos";
        interval = setInterval(function(){
            segundos--;
            if(segundos <= 0){
                clearInterval(interval);
                tiempoRestante.textContent = "¡Tiempo terminado!";
            }
            else {
                tiempoRestante.textContent = "Tiempo restante: " + segundos + " segundos";
            }
        }, 1000);
    }
});

btnDetener.addEventListener("click", function(){
    if(interval != null){
        clearInterval(interval);
        interval = null;
    }
});

btnReiniciar.addEventListener("click", function(){
    if(interval != null){
        clearInterval(interval);
        interval = null;
    }
    tiempoRestante.textContent = "";
    document.getElementById("segundos").value = "";
});