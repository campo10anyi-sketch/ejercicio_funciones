/**
 * volumen de una esfera 
 */

 
function volesfera() {
    let numero1 = Number(document.getElementById("numero1").value);
    Math.PI
    const  valc = 4/3

    let resultado = valc * Math.PI * (numero1 * numero1 * numero1);

    document.getElementById("esfera").innerHTML = resultado.toFixed(2);
}
