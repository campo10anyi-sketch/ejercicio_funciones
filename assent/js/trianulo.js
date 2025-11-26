/**
 * el area de un triangulo 
 */

function voltriangulo() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    

    let resultado = (numero1 * numero2)/2;

    document.getElementById("triangulo").innerHTML = resultado;
}
