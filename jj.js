const prompt = require ('prompt-sync')();

let Numero1 = Number (prompt("Digite um valor: "));
let Numero2 = Number (prompt("Digite o outro valor: "));

try {

    if (Numero2 === 0){
        throw new Error ("Não foi possível, sinto muito.")
    }

    let resultado = numero1 / Numero2;
    console.log ("Resultado ", resultado);

} catch (error) {

    console.log ("Error: " , erro.message);

}
