/**
 * el area de un cuadrado 
 */

function volcuadra() {
    let numero1 = Number(document.getElementById("numero1").value);
   
    let resultado = (numero1 * numero1);

    document.getElementById("cuadrado").innerHTML = resultado;
}
