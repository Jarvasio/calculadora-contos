let dados 
let contos

//Cálculo de Euros para Contos
function convC(){
    dados = document.getElementById("valorE").value;
    contos = dados * 200.482/1000
    console.log(contos);
}

//Cálculo de Contos para Euros
function convE(){
    dados = document.getElementById("valorC").value;
    contos = dados / 200.482 * 1000
    console.log(contos);
}