import { planetas } from "./infoplanets.js";
var canvas = document.getElementById('jogo');
var ctx = canvas.getContext('2d');

var personagemimg = new Image();
var fundoimg = new Image();

// Gravidade inicial: Terra
var gravidade = 0.981;

function trocarPlaneta(nome) {
  const planeta = planetas[nome];

  if (!planeta) return;

  // Trocar gravidade e cenário
  gravidade = planeta.gravidade;
  fundoimg.src = planeta.fundo;

  // Mostrar informações do planeta
  document.getElementById("infoPlaneta").hidden = false;

  document.getElementById("nomePlaneta").textContent = nome.toUpperCase();

  document.getElementById("descricaoPlaneta").textContent = planeta.descricao;

  document.getElementById("gravidadePlaneta").textContent =
    (gravidade * 10).toFixed(2) + " m/s²";
  document.getElementById("temperaturaPlaneta").textContent =
    planeta.temperatura + " °C";
}

// Identificar os cliques nos planetas

document.querySelectorAll("[data-planeta]").forEach((elemento) => {
  elemento.addEventListener("click", () => {
    trocarPlaneta(elemento.dataset.planeta);
  });
});

// Começar na Terra
trocarPlaneta("terra");

function fundo() {
  if (fundoimg.complete && fundoimg.naturalWidth > 0) {
    ctx.drawImage(fundoimg, 0, 0, canvas.width, canvas.height);
  }
}

class Jogador {
  constructor() {
    this.posicao = {
      x: 100,
      y: 420
    };

    this.velocidade = {
      x: 0,
      y: 0
    };

    this.width = 80;
    this.height = 100;
    this.noChao = true;
  }

  desenhar() {
    this.personagem();
  }

  personagem() {
    if (botoes.direita.pressed) {
      personagemimg.src = "./img/pixil-frame-7.png";
    }
    else if (botoes.esquerda.pressed) {
      personagemimg.src = "./img/frame4.png";
    }
    else {
      personagemimg.src = "./img/pixil-frame-5.png";
    }

    if (personagemimg.complete && personagemimg.naturalWidth > 0) {
      ctx.drawImage(
        personagemimg,
        this.posicao.x,
        this.posicao.y,
        this.width,
        this.height
      );
    }
  }

  update() {
    this.desenhar();

    this.posicao.y += this.velocidade.y;
    this.posicao.x += this.velocidade.x;

    if (this.posicao.y + this.height + this.velocidade.y <= 570) {
      this.velocidade.y += gravidade;
      this.noChao = false;
    }
    else {
      this.velocidade.y = 0;
      this.posicao.y = 570 - this.height;
      this.noChao = true;
    }
  }
}


const jogador = new Jogador();

const botoes = {
  direita: {
    pressed: false
  },
  esquerda: {
    pressed: false
  }
};


function animate() {
  requestAnimationFrame(animate);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  fundo();

  jogador.update();

  if (botoes.direita.pressed) {
    jogador.velocidade.x = 2;
  }
  else if (botoes.esquerda.pressed) {
    jogador.velocidade.x = -2;
  }
  else {
    jogador.velocidade.x = 0;
  }
}

animate();


addEventListener('keydown', ({ keyCode }) => {
  switch (keyCode) {
    case 65:
      botoes.esquerda.pressed = true;
      console.log(keyCode)
      break;

    case 68:
      botoes.direita.pressed = true;
      console.log(keyCode)
      break;

    case 87:
      if (jogador.noChao) {
        jogador.velocidade.y = -9;
        jogador.noChao = false;
        console.log(keyCode)
      }
      break;
      }
});

addEventListener('keyup', ({ keyCode }) => {
  switch (keyCode) {
    case 65:
      botoes.esquerda.pressed = false;
      break;

    case 68:
      botoes.direita.pressed = false;
      break;
  }
});
