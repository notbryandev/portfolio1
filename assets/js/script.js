const botao = document.querySelector(".btn1");
botao.addEventListener("click", function () {
    alert("Obrigado pelo interesse!");
});

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const links = document.querySelectorAll(".menu a");

toggle.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});

links.forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("aberto");
    });
});

const form = document.querySelector(".form-contato");

form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o recarregamento padrão da página

    const nome = form.nome.value;
    const email = form.email.value;

    if (email.includes("@")) {
        alert("Mensagem enviada, " + nome + "!");
    } else {
        alert("Por favor, insira um e-mail válido.");
        return;
    }
}
);