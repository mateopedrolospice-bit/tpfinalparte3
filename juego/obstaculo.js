class Obstacle {
  constructor() {
    this.x = width;
    this.y = 280;
    this.ancho = 35;
    this.alto = 55;
    this.velocidad = 5;
  }

  actualizar() {
    this.x -= this.velocidad;
  }

  mostrar() {
    image(imgObstaculo, this.x, this.y, this.ancho, this.alto);
  }

  salidoDePantalla() {
    return this.x < -this.ancho;
  }
}
