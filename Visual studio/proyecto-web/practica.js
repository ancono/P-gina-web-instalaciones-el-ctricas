alert("Esto es JavaScript");
alert("Hola, \n¿Que tal?");
var edad = 17;
var saludo = "Tengo 17 años";
var esEstudiante = true;

document.write(saludo + "<br>");

var precioProducto = 15;
var cantidadComprada = 3;
var costeTotal = precioProducto * cantidadComprada;
var resumen = "El coste total de su compra es:" + costeTotal + "euros.";

document.write(resumen + "<br>");

var nombreUsuario = prompt("Por favor, introduce su nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web," + nombreUsuario;

document.write(mensajeBienvenida + "<br>");

var numeroAleatorio = Math.round(Math.random() * 10);
var resultadoTextual = "El número aleatorio generado es:" + numeroAleatorio;

document.write(resultadoTextual + "<br>");

var edadUsuario = parseInt(prompt("Dime tu edad"));

if (edadUsuario >= 18) {
    document.write("Acceso concedido" + "<br>");
} else {
    document.write("Acceso denegado" + "<br>");
}

var contador = 1

while (contador <= 10) {
    document.write("Elemento de número" + contador + "<br>");
    contador = contador + 1;
}

function ejecutarMensaje() {
    alert("!Estupendo¡ El botón ha ejecutado la función correctamente");
}

function escribe() {
    var textoIngresado = document.getElementsByName('cuadrol')[0].value;
    document.write("Has indicado que tu asignatura favorita es: " + textoIngresado);
}