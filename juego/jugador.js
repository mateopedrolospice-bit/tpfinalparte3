class Player {
  constructor() {
    this.x = 220; 
    this.y = 260;
    this.ancho = 60;
    this.alto = 80;
    this.vy = 0;
    this.gravedad = 0.6;
    this.fuerzaSalto = -11;
    this.suelo = 260;
    this.vidas = 3;
  }

  actualizar() {
    this.y += this.vy;
    this.vy += this.gravedad;

    if (this.y > this.suelo) {
      this.y = this.suelo;
      this.vy = 0;
    }
  }

  saltar() {
    if (this.y === this.suelo) {
      this.vy = this.fuerzaSalto;
    }
  }

  mostrar() {
    image(imgAsterion, this.x, this.y, this.ancho, this.alto);
  }

  colisiona(obs) {
    let margenX = 12;
    let margenY = 10;
    
    return (
      this.x + margenX < obs.x + obs.ancho &&
      this.x + this.ancho - margenX > obs.x &&
      this.y + margenY < obs.y + obs.alto &&
      this.y + this.alto > obs.y
    );
  }
}
