/**
 * el area de un trapecio
 */

function voltra() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);
   
   
    let resultado =(numero1 + numero2 * numero3) /2;

    document.getElementById("trapecio").innerHTML = resultado;
}