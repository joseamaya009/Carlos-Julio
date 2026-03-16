// 4
const btnContador = document.getElementById("btnContador");
const contador = document.getElementById("contador");
let numeroClics = 0;

btnContador.addEventListener("click", function(){
    numeroClics++;
    contador.innerText = "Número de clics: " + numeroClics;
    // añadir un registro de cada click
    const entry = document.createElement("p");
    entry.innerText = "Clics: " + numeroClics;
    document.getElementById("historial").appendChild(entry);
});

// 5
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
});

// 6
const miForm = document.getElementById("miForm");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const mensaje = document.getElementById("mensaje");

miForm.addEventListener("submit", function(event){
    event.preventDefault(); // evitar envío real
    if(nombre.value.trim() === "" || correo.value.trim() === "" || edad.value.trim() === ""){
        mensaje.innerText = "Debe completar todos los campos";
        mensaje.style.color = "red";
    } else {
        mensaje.innerText = "Formulario enviado correctamente";
        mensaje.style.color = "green";
        // podrías procesar los datos aquí
        miForm.reset();
    }
});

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