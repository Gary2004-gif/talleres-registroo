const form = document.getElementById("registroForm");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", function(e) {

e.preventDefault();

const nombre = document.getElementById("nombre").value;
const celular = document.getElementById("celular").value;
const ciudad = document.getElementById("ciudad").value;
const edad = document.getElementById("edad").value;
const taller = document.getElementById("taller").value;

const pin = Math.floor(1000 + Math.random() * 9000);

const id = nombre.substring(0,2).toUpperCase() + Math.floor(100 + Math.random()*900);

const datos = {
nombre: nombre,
celular: celular,
ciudad: ciudad,
edad: edad,
taller: taller,
pin: pin,
id: id
};

fetch("https://script.google.com/macros/s/AKfycbxiZNEfFyUOTGXV7RM-wP-BP-EhPJlkhuPrE1vbnClkyajSbFTok9CmGK9ftYmcZjX2mg/exec", {
method: "POST",
body: JSON.stringify(datos)
})
.then(res => res.text())
.then(respuesta => {

mensaje.textContent =
"Registro exitoso | PIN: " + pin + " | ID: " + id;

var mensajeWA =
"Hola, me registré al taller.\n\n" +
"Nombre: " + nombre + "\n" +
"Taller: " + taller + "\n" +
"PIN: " + pin + "\n" +
"ID: " + id;

var telefono = "52" + 7297345453;

var url = "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensajeWA);

window.open(url, "_blank");

form.reset();

})
.catch(error => {

mensaje.textContent = "Error intenta de nuevo";

});

});


// CALENDARIO DE TALLERES DESDE GOOGLE SHEETS

const calendario = document.getElementById("calendario");

fetch("https://script.google.com/macros/s/AKfycbxiZNEfFyUOTGXV7RM-wP-BP-EhPJlkhuPrE1vbnClkyajSbFTok9CmGK9ftYmcZjX2mg/exec")
.then(res => res.json())
.then(data => {

data.forEach(t => {

const div = document.createElement("div");
div.className = "dia";

var fecha = new Date(t.fecha);

var fechaBonita = fecha.toLocaleDateString("es-MX", {
day: "numeric",
month: "long",
year: "numeric"
});

var cuposTexto = "";

if (t.cupos <= 0) {
cuposTexto = "❌ AGOTADO";
div.style.background = "#ffd6d6";
} else {
cuposTexto = "Quedan " + t.cupos + " lugares";
div.style.background = "#eaffea";
}

div.innerHTML =
"<strong>" + fechaBonita + "</strong> - " +
t.taller + " (" + t.hora + ")" +
"<br><small>" + cuposTexto + "</small>";

if (t.cupos > 0) {

div.style.cursor = "pointer";

div.onclick = function(){

document.getElementById("taller").value =
t.taller + " | " + fechaBonita + " | " + t.hora;

mensaje.textContent =
"Taller seleccionado: " + t.taller + " (" + t.hora + ")";

};

}

calendario.appendChild(div);

});

});