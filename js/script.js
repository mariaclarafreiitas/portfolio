// =========================================
// Portfólio - Maria Clara Freitas
// Recursos em JavaScript do site
// =========================================

// 1) Menu do celular: abre e fecha ao clicar no botão ☰
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector(".menu");

if (botaoMenu) {
  botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
  });
}

// 2) Saudação de acordo com o horário (página inicial)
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

// 3) Frases que me inspiram (página Sobre)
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

    // volta para a primeira frase quando chega no fim da lista
    if (fraseAtual >= frases.length) {
      fraseAtual = 0;
    }

    textoFrase.textContent = "“" + frases[fraseAtual].texto + "”";
    autorFrase.textContent = "— " + frases[fraseAtual].autor;
  });
}

// 4) Filtro dos links de estudo (página Estudos)
const botoesFiltro = document.querySelectorAll(".filtro");
const cardsEstudo = document.querySelectorAll(".card-estudo");

for (let i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].addEventListener("click", function () {
    const escolhido = this.dataset.filtro;

    // marca o botão clicado como ativo
    for (let j = 0; j < botoesFiltro.length; j++) {
      botoesFiltro[j].classList.remove("ativo");
    }
    this.classList.add("ativo");

    // mostra só os cards da categoria escolhida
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

// 5) Ano atual no rodapé
const ano = document.getElementById("ano");

if (ano) {
  ano.textContent = new Date().getFullYear();
}
