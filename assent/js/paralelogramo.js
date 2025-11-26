/**
 * el area del paralelogramo
 */
function volpara() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    

    let resultado = numero1 * numero2 ;

    document.getElementById("paralelogramo").innerHTML = resultado;
}
