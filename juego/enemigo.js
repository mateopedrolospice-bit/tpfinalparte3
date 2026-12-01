class Enemie {
  constructor() {
    this.x = 120;
    this.y = 250;
    this.ancho = 55;
    this.alto = 90;
  }

  actualizar() {
  }

  mostrar() {
    image(imgTeseo, this.x, this.y, this.ancho, this.alto);
  }
}
