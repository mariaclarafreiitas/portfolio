const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector(".menu");

if (botaoMenu) {
  botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
  });
}

const saudacao = document.getElementById("saudacao");

if (saudacao) {
  const hora = new Date().getHours();
  let mensagem;

  if (hora < 12) {
    mensagem = "Bom dia! ☀️";
  } else if (hora < 18) {
    mensagem = "Boa tarde! 🌤️";
  } else {
    mensagem = "Boa noite! 🌙";
  }

  saudacao.textContent = mensagem;
}

const frases = [
  { texto: "A melhor forma de prever o futuro é inventá-lo.", autor: "Alan Kay" },
  { texto: "Toda pessoa especialista já foi iniciante um dia.", autor: "Helen Hayes" },
  { texto: "Comece onde você está. Use o que você tem. Faça o que você pode.", autor: "Arthur Ashe" },
  { texto: "A frase mais perigosa é: sempre fizemos assim.", autor: "Grace Hopper" }
];

const botaoFrase = document.getElementById("botao-frase");
const textoFrase = document.getElementById("texto-frase");
const autorFrase = document.getElementById("autor-frase");
let fraseAtual = 0;

if (botaoFrase) {
  botaoFrase.addEventListener("click", function () {
    fraseAtual = fraseAtual + 1;

    if (fraseAtual >= frases.length) {
      fraseAtual = 0;
    }

    textoFrase.textContent = "“" + frases[fraseAtual].texto + "”";
    autorFrase.textContent = "— " + frases[fraseAtual].autor;
  });
}

const botoesFiltro = document.querySelectorAll(".filtro");
const cardsEstudo = document.querySelectorAll(".card-estudo");

for (let i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].addEventListener("click", function () {
    const escolhido = this.dataset.filtro;

    for (let j = 0; j < botoesFiltro.length; j++) {
      botoesFiltro[j].classList.remove("ativo");
    }
    this.classList.add("ativo");

    for (let k = 0; k < cardsEstudo.length; k++) {
      const categoria = cardsEstudo[k].dataset.categoria;

      if (escolhido === "todos" || escolhido === categoria) {
        cardsEstudo[k].classList.remove("escondido");
      } else {
        cardsEstudo[k].classList.add("escondido");
      }
    }
  });
}

const ano = document.getElementById("ano");

if (ano) {
  ano.textContent = new Date().getFullYear();
}
