const prompt = require ('prompt-sync')();

let nome = ("Digite o nome: ")
let Email = ("Digite o Email: ")
let senha = ("Digite o senha: ")

if (nome.trim() === "") {
    throw new Error("Nome inválido!")
}

if (!email.includes("@")) {
    throw new Error("Email inválido!")
}

if (senha.length < 6) {
    throw new Error("A senha deve ter pelo menos 6 caracteres")
}

console.log("Cadastro realizado");