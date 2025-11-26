
/**
 * ccalcular la area de cubo 
 * 
 */
function volCubo() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);

    let resultado = volumenCubo(numero1, numero2, numero3)

    document.getElementById("cubo").innerHTML = resultado;
}
function volumenCubo(numero1, numero2, numero3){
    return "El volumen de cubo es: " + (numero1 * numero2 * numero3);
}

    
    
    



    