// Carrossel de 5 fotos
let indexFoto = 0;
const fotos = document.querySelectorAll(".fotos-container .foto");
setInterval(() => {
  fotos[indexFoto].classList.remove("ativa");
  indexFoto = (indexFoto + 1) % fotos.length;
  fotos[indexFoto].classList.add("ativa");
}, 3000);

// Música de fundo
const musica = document.getElementById("musica");
const btnMusica = document.getElementById("playMusic");
btnMusica.addEventListener("click", () => {
  if(musica.paused){
    musica.play();
    btnMusica.textContent = "🔇 Pausar música";
  } else {
    musica.pause();
    btnMusica.textContent = "🎵 Tocar música";
  }
});

// Botão surpresa com corações e emojis extras
const btnSurpresa = document.getElementById("surpresa");
btnSurpresa.addEventListener("click", () => {
  for (let i = 0; i < 30; i++) criarCoracao();
  
  const emojis = ["💑","⭐","✨"];
  for (let i = 0; i < 15; i++) {
    const extra = document.createElement("div");
    extra.classList.add("extraEmoji");
    extra.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    extra.style.left = Math.random() * 100 + "vw";
    extra.style.fontSize = (Math.random() * 15 + 15) + "px";
    extra.style.animationDuration = (Math.random() * 2 + 2) + "s";
    document.getElementById("container").appendChild(extra);
    setTimeout(() => extra.remove(), 3000);
  }
});

// Função criar corações
const mensagensClique = ["Te amo ❤️", "Você é linda 😘", "Sempre juntos 💕"];
function criarCoracao() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 20) + "px";
  heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
  document.getElementById("container").appendChild(heart);

  heart.addEventListener("click", () => {
    heart.classList.add("clicked");
    const msg = document.createElement("p");
    msg.textContent = mensagensClique[Math.floor(Math.random() * mensagensClique.length)];
    msg.style.position = "absolute";
    msg.style.left = heart.offsetLeft + "px";
    msg.style.top = heart.offsetTop + "px";
    msg.style.color = "#fff";
    msg.style.fontWeight = "bold";
    msg.style.textShadow = "0 2px 6px rgba(0,0,0,0.5)";
    document.getElementById("container").appendChild(msg);
    setTimeout(() => msg.remove(), 2000);
    setTimeout(() => heart.remove(), 300);
  });

  setTimeout(() => heart.remove(), 5000);
}

// Botão segredo (❓)
const senhaCorreta = "12/06";
const btnSegredo = document.getElementById("segredo");
const conteudo = document.getElementById("conteudoSecreto");

btnSegredo.addEventListener("click", () => {
  const tentativa = prompt("Qual nossa data especial? 💖");
  if(tentativa === senhaCorreta){
    conteudo.style.display = "block";
    conteudo.style.opacity = 0;
    conteudo.style.transition = "opacity 1s";
    setTimeout(() => { conteudo.style.opacity = 1; }, 50);
  } else {
    alert("Ops! Não é essa data 😢");
  }
});

// Partículas flutuantes contínuas
function criarParticle() {
  const particle = document.createElement("div");
  particle.classList.add("particle");
  particle.textContent = "❤️";
  particle.style.left = Math.random() * 100 + "vw";
  particle.style.fontSize = (Math.random() * 10 + 8) + "px";
  particle.style.animationDuration = (Math.random() * 8 + 8) + "s";
  document.getElementById("container").appendChild(particle);
  setTimeout(() => particle.remove(), 10000);
}
setInterval(criarParticle, 500);