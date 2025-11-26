/**
 * calcular el volumen del cilindro 
 */
function volcilindro() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    

    let resultado = Math.PI *(numero2 * numero2) * numero1;

    document.getElementById("cilindro").innerHTML = resultado.toFixed(2);
}

