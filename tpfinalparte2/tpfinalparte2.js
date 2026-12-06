//video: Ivan Ferrin
// https://youtu.be/G7FwlCNEHcc

let miJuego;
let imgFinal;
let imgFondo;
let musica;

let spritesArriba = [];
let spritesIzquierda = [];
let spritesCorrer = [];
let spritesEnemigo = [];

let arriba_cant = 3;
let izquierda_cant = 3;
let correr_cant = 3;
let enemi_cant = 5;

function preload() {
  imgFinal = loadImage('Data/final.jpg');
  imgFondo = loadImage('Data/fondo.png');
  musica = loadSound('musica.mp3');

  // Carga de sprites con bucles for y push (Estilo TP1)
  for (let a = 0; a < arriba_cant; a++) {
    spritesArriba.push(loadImage("Data/arriba_" + a + ".png"));
  }
  for (let a = 0; a < izquierda_cant; a++) {
    spritesIzquierda.push(loadImage("Data/izquierd_" + a + ".png"));
  }
  for (let a = 0; a < correr_cant; a++) {
    spritesCorrer.push(loadImage("Data/correr_" + a + ".png"));
  }
  for (let a = 0; a < enemi_cant; a++) {
    spritesEnemigo.push(loadImage("Data/enemi_" + a + ".png"));
  }
}

function setup() {
  createCanvas(800, 400);
  noSmooth();
  miJuego = new Juego();
}

function draw() {
  miJuego.dibujar();
}

function keyPressed() {
  if (miJuego.estado === "inicio" && keyCode === ENTER) {
    miJuego.comenzarJuego();
  } else if (miJuego.estado === "jugando") {
    miJuego.personaje.teclaPresionada(keyCode);
  } else {
    miJuego.teclaPresionada(keyCode);
  }
  return false;
}

function mousePressed() {
  if (miJuego) {
    miJuego.clickMouse();
  }
}
