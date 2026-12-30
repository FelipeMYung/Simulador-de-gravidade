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

class Plataforma {
  constructor(x, y, largura, altura) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.hitbox = {
  offsetX: 28,
  offsetY: 10,
  width: 24,
  height: 70
};
  }

  desenhar() {
    ctx.fillStyle = "green";

    ctx.fillRect(
      this.x,
      this.y,
      this.largura,
      this.altura
    );
  }
}

class Jogador {
  desenharHitbox() {
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;

  ctx.strokeRect(
    this.posicao.x + this.hitbox.offsetX,
    this.posicao.y + this.hitbox.offsetY,
    this.hitbox.width,
    this.hitbox.height
  );
}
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

// Área de colisão do personagem
this.hitbox = {
  offsetX: 20,
  offsetY: 10,
  width: 40,
  height: 80
};
  }

  desenhar() {
  this.personagem();
  this.desenharHitbox();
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

  u
update() {
  this.desenhar();

  // Posição anterior dos pés da hitbox
  const peAnterior =
    this.posicao.y +
    this.hitbox.offsetY +
    this.hitbox.height;

  // Atualizar posição
  this.posicao.y += this.velocidade.y;
  this.posicao.x += this.velocidade.x;

  // Aplicar gravidade
  this.velocidade.y += gravidade;

  this.noChao = false;

  // Colisão com plataformas
  plataformas.forEach((plataforma) => {

    const peAtual =
      this.posicao.y +
      this.hitbox.offsetY +
      this.hitbox.height;

    const esquerda =
      this.posicao.x + this.hitbox.offsetX;

    const direita =
      esquerda + this.hitbox.width;

    if (
      this.velocidade.y >= 0 &&
      peAnterior <= plataforma.y &&
      peAtual >= plataforma.y &&
      direita > plataforma.x &&
      esquerda < plataforma.x + plataforma.largura
    ) {
      this.posicao.y =
        plataforma.y -
        this.hitbox.offsetY -
        this.hitbox.height;

      this.velocidade.y = 0;
      this.noChao = true;
    }
  });

  // Colisão com o chão
  const peAtual =
    this.posicao.y +
    this.hitbox.offsetY +
    this.hitbox.height;

  if (peAtual >= 530) {
    this.posicao.y =
      530 -
      this.hitbox.offsetY -
      this.hitbox.height;

    this.velocidade.y = 0;
    this.noChao = true;
  }
}

}

const plataformas = [
  new Plataforma(230, 520, 130, 15),
  new Plataforma(420, 505, 130, 15)
];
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
  plataformas.forEach((plataforma) => {
  plataforma.desenhar();
});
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
