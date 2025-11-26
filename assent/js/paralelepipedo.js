/**
 * calcular el volumen del paralelepipedo 
 */
function volparalelepipedo() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);

    let resultado = volumenparalelepipedo(numero1, numero2, numero3)

    document.getElementById("paralelepipedo").innerHTML = resultado;
}
function volumenparalelepipedo(numero1, numero2, numero3){
    return "El volumen del paralelepidedo es: " + (numero1 * numero2 * numero3);
}