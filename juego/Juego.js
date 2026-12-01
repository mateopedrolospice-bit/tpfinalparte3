class Juego {
  constructor() {
    this.estado = "INICIO";
    this.player = new Player();
    this.enemie = new Enemie();
    this.obstaculos = [];
    this.tiempoInicio = 0;
    this.tiempoLimite = 20;
  }

  actualizar() {
    if (this.estado === "JUGANDO") {
      let tiempoTranscurrido = (millis() - this.tiempoInicio) / 1000;
      if (tiempoTranscurrido >= this.tiempoLimite) {
        this.estado = "GANASTE";
      }

      if (frameCount % 120 === 0) {
        this.obstaculos.push(new Obstacle());
      }

      this.player.actualizar();
      this.enemie.actualizar();

      for (let i = this.obstaculos.length - 1; i >= 0; i--) {
        this.obstaculos[i].actualizar();

        if (this.player.colisiona(this.obstaculos[i])) {
          this.player.vidas--;
          this.obstaculos.splice(i, 1);
          if (this.player.vidas <= 0) {
            this.estado = "PERDISTE";
          }
        } else if (this.obstaculos[i].salidoDePantalla()) {
          this.obstaculos.splice(i, 1);
        }
      }
    }
  }

  mostrar() {
    image(imgFondo, 0, 0, width, height);

    if (this.estado === "INICIO") {
      this.pantallaInicio();
    } else if (this.estado === "JUGANDO") {
      this.player.mostrar();
      this.enemie.mostrar();

      for (let i = 0; i < this.obstaculos.length; i++) {
        this.obstaculos[i].mostrar();
      }

      this.interfazUI();
    } else if (this.estado === "GANASTE") {
      this.pantallaFin(true);
    } else if (this.estado === "PERDISTE") {
      this.pantallaFin(false);
    } else if (this.estado === "CREDITOS") {
      this.pantallaCreditos();
    }
  }

  pantallaInicio() {
    fill(0, 150);
    rect(0, 0, width, height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("LA CARGA DE ASTERIÓN", width / 2, 120);
    textSize(18);
    text("Presiona [ENTER] para Iniciar", width / 2, 200);
    text("Presiona [C] para Créditos e Instrucciones", width / 2, 250);
  }

  pantallaCreditos() {
    fill(0, 200);
    rect(0, 0, width, height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(22);
    text("INSTRUCCIONES Y CRÉDITOS", width / 2, 60);
    textSize(15);
    text("Esquiva las columnas saltando con la FLECHA ARRIBA.", width / 2, 115);
    text("Sobrevive 20 segundos para vencer a Teseo y ser libre.", width / 2, 145);

    textSize(14);
    text("Mateo Lospice", width / 2, 195);
    text("Programación para medios interactivos orientada a las tecnologías web, 2026.", width / 2, 225);

    textSize(16);
    text("Presiona [BACKSPACE] para volver al menú", width / 2, 290);
  }

  pantallaFin(gano) {
    fill(0, 180);
    rect(0, 0, width, height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    if (gano) {
      text("¡GANASTE! Teseo cayó vencido.", width / 2, 150);
      textSize(18);
      text("Marchas hacia el exterior, furioso y libre.", width / 2, 200);
    } else {
      text("PERDISTE...", width / 2, 150);
      textSize(18);
      text("El sol reverbera en la sangre. El Minotauro cayó.", width / 2, 200);
    }
    text("Presiona [R] para Reiniciar", width / 2, 280);
  }

  interfazUI() {
    fill(255);
    textSize(16);
    text("Vidas:", 40, 30);
    for (let i = 0; i < this.player.vidas; i++) {
      image(imgCorazon, 70 + (i * 30), 18, 20, 20);
    }

    let tiempoRestante = max(0, this.tiempoLimite - floor((millis() - this.tiempoInicio) / 1000));
    text("Tiempo: " + tiempoRestante + "s", width - 90, 30);
  }

  teclas(k) {
    if (this.estado === "INICIO") {
      if (k === ENTER) {
        this.reiniciarJuego();
        this.estado = "JUGANDO";
      } else if (k === 67) {
        this.estado = "CREDITOS";
      }
    } else if (this.estado === "CREDITOS") {
      if (k === BACKSPACE) {
        this.estado = "INICIO";
      }
    } else if (this.estado === "JUGANDO") {
      if (k === UP_ARROW) {
        this.player.saltar();
      }
    } else if (this.estado === "GANASTE" || this.estado === "PERDISTE") {
      if (k === 82) {
        this.reiniciarJuego();
        this.estado = "JUGANDO";
      }
    }
  }

  reiniciarJuego() {
    this.player = new Player();
    this.enemie = new Enemie();
    this.obstaculos = [];
    this.tiempoInicio = millis();
  }
}
