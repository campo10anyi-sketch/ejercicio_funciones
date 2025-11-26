/**
 *  volumen del cono
 */
function volcono() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    

    let resultado = (Math.PI * numero1 * numero1 * numero2)/3;

    document.getElementById("cono").innerHTML = resultado;
}
