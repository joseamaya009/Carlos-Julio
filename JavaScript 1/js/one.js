// 1
const btnMensaje = document.getElementById("btnMensaje");
const resultado = document.getElementById("resultado");
btnMensaje.addEventListener("click", function(){
    resultado.innerText = "Hola mundo desde JavaScript";
});

// 2
const btnSuma = document.getElementById("btnSuma");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const resultadoSuma = document.getElementById("resultadoSuma");

btnSuma.addEventListener("click", function(){
    const suma = parseFloat(num1.value) + parseFloat(num2.value);
    resultadoSuma.innerText = "El resultado de la suma es: " + suma;
});

// 3
const btnOriginal = document.getElementById("btnOriginal");
const btnRojo = document.getElementById("btnRojo");
const btnAzul = document.getElementById("btnAzul");
const btnVerde = document.getElementById("btnVerde");

btnOriginal.addEventListener("click", function(){
    document.body.style.backgroundColor = "white";
});

btnRojo.addEventListener("click", function(){
    document.body.style.backgroundColor = "red";
});

btnAzul.addEventListener("click", function(){
    document.body.style.backgroundColor = "blue";
});

btnVerde.addEventListener("click", function(){
    document.body.style.backgroundColor = "green";
});