//Mateo Lospice
//https://youtu.be/pVjygCEGXxI?si=ggzqMD11xXeOThmv
let juego;
let imgFondo, imgAsterion, imgTeseo, imgObstaculo, imgCorazon;

function preload() {
  imgFondo = loadImage('data/fondo.png');
  imgAsterion = loadImage('data/asterion.png');
  imgTeseo = loadImage('data/teseo.png');
  imgObstaculo = loadImage('data/obstaculo.png');
  imgCorazon = loadImage('data/corazon.png');
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  background(0);
  juego.actualizar();
  juego.mostrar();
}

function keyPressed() {
  juego.teclas(keyCode);
}
