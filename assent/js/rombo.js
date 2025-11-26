/**
 * el area de un rombo
 */

function volrom() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
   
    let resultado = numero1 * numero2 / 2 ;

    document.getElementById("Rombo").innerHTML = resultado;
}