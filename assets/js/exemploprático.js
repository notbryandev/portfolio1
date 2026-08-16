let nome = "Bryan";
const idade = 26;
let texto = "Olá!"; // string
let numero = 42;  // number
let ativo = true;  // boolean
let lista = ["a", "b", "c"]  // array
let pessoa = { nome: "Bryan", idade: 26};  // objeto

const botao = document.querySelector(".btn1");     // Selecionar um elemento pela classe -> vou usar esse comando o tempo inteiro
botao.addEventListener("click", function () {        // assim como tem o "click", existem outros eventos como "mouseover", "submit", etc. Roda uma função quando acontece.
    alert("Você clicou!"); 
});

botao.textContent = "Fale comigo";     // Mudar o texto dele

botao.style.backgroundColor = "red";     // Mudar um estilo