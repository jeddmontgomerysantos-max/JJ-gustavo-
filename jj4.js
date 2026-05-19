const fs = require("fs") // file system

try {
    //leitura arquivo sincrona
    const dados = fs.readFileSync("dados.json", "utf8");

    const json = JSON.parse(dados);

    console.log(json)

} catch (erro) {
    console.log("Erro ", erro.message)
}