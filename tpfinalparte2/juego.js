class Juego {
  constructor() {
    this.estado = "inicio";
    this.personaje = new Personaje(400, 330);
    this.enemigos = [];
    this.crearEnemigos();
    this.puntuacion = 0;
    this.meta = 15;
    this.yFondo = 0;
    this.velocidadFondo = 2;
   this.velocidadFondo = 2;
    if (imgFondo) {
      this.altoFondo = (imgFondo.height * width) / imgFondo.width;
    } else {
      this.altoFondo = height;
    }

    this.botonComenzar = { x: 300, y: 312, w: 200, h: 42 };
    this.botonReiniciar = { x: 300, y: 336, w: 200, h: 40 };
  }

  crearEnemigos() {
    for (let i = 0; i < 6; i++) {
      this.enemigos.push(new Enemigo());
    }
  }

  dibujar() {
    background(30);
    if (this.estado === "inicio") {
      this.pantallaInicio();
    } else if (this.estado === "jugando") {
      this.jugar();
    } else if (this.estado === "ganaste") {
      this.pantallaGanaste();
    } else if (this.estado === "perdiste") {
      this.pantallaPerdiste();
    }
  }

  sobreBoton(boton) {
    return (
      mouseX >= boton.x &&
      mouseX <= boton.x + boton.w &&
      mouseY >= boton.y &&
      mouseY <= boton.y + boton.h
    );
  }

  dibujarBoton(texto, boton, colorBase) {
    push();
    rectMode(CORNER);

    if (this.sobreBoton(boton)) {
      stroke(255, 255, 255);
      fill(lerpColor(colorBase, color(255), 0.25));
    } else {
      stroke(255, 200, 0);
      fill(colorBase);
    }

    strokeWeight(2);
    rect(boton.x, boton.y, boton.w, boton.h, 6);

    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(16);
    text(texto, boton.x + boton.w / 2, boton.y + boton.h / 2 + 1);
    pop();
  }

  pantallaInicio() {
    if (imgFinal) {
      image(imgFinal, 0, 0, width, height);
    }

    push();
    rectMode(CORNER);
    fill(0, 170);
    noStroke();
    rect(0, 0, width, height);
    pop();

    textAlign(CENTER, CENTER);
    textSize(14);
    fill(255, 200, 0);
    text("INSTRUCCIONES:", width / 2, 195);

    fill(255);
    textSize(13);
    text("- Movimiento: Flechas o W, A, S, D", width / 2, 220);
    text("- Disparar: Barra Espaciadora", width / 2, 242);
    text("- Objetivo: Derrota a 15 enemigos", width / 2, 264);

    fill(180, 255, 180);
    textSize(12);
    text("Presiona ENTER o hacé clic en Comenzar", width / 2, 294);

    this.dibujarBoton("Comenzar", this.botonComenzar, color(0, 220, 90));
  }

  dibujarFondo() {
    if (!imgFondo) {
      background(20, 40, 20);
      return;
    }

    let h = this.altoFondo;
    this.yFondo = (this.yFondo + this.velocidadFondo) % (2 * h);

    let n = floor(this.yFondo / h);
    let y = this.yFondo - n * h;

    this.dibujarTile(y, n % 2 === 1);
    this.dibujarTile(y - h, (n + 1) % 2 === 1);
  }

  dibujarTile(y, espejado) {
    push();
    if (espejado) {
      translate(0, y + this.altoFondo);
      scale(1, -1);
      image(imgFondo, 0, 0, width, this.altoFondo);
    } else {
      image(imgFondo, 0, y, width, this.altoFondo);
    }
    pop();
  }

  jugar() {
    this.dibujarFondo();

    this.personaje.dibujar();

    for (let i = 0; i < this.enemigos.length; i++) {
      this.enemigos[i].dibujar(this.personaje.posX, this.personaje.posY);

      if (
        this.personaje.vidas > 0 &&
        dist(
          this.personaje.posX,
          this.personaje.posY,
          this.enemigos[i].posX,
          this.enemigos[i].posY
        ) < 25
      ) {
        this.personaje.perderVida();
        this.enemigos[i].reaparecer();

        if (this.personaje.vidas <= 0) {
          this.estado = "perdiste";
        }
      }

      for (let k = 0; k < this.enemigos[i].balas.length; k++) {
        let balaEnemiga = this.enemigos[i].balas[k];
        if (
          balaEnemiga.disparada &&
          this.personaje.vidas > 0 &&
          dist(
            balaEnemiga.posX,
            balaEnemiga.posY,
            this.personaje.posX,
            this.personaje.posY
          ) < 20
        ) {
          balaEnemiga.disparada = false;
          this.personaje.perderVida();

          if (this.personaje.vidas <= 0) {
            this.estado = "perdiste";
          }
        }
      }

      for (let j = 0; j < this.personaje.balas.length; j++) {
        let b = this.personaje.balas[j];
        if (
          b.disparada &&
          dist(b.posX, b.posY, this.enemigos[i].posX, this.enemigos[i].posY) < 20
        ) {
          this.puntuacion++;
          this.enemigos[i].reaparecer();
          b.disparada = false;

          if (this.puntuacion >= this.meta) {
            this.estado = "ganaste";
          }
        }
      }
    }

    textAlign(LEFT, TOP);
    fill(255);
    textSize(14);
    text("Vidas: " + this.personaje.vidas, 20, 20);
    text("Derrotados: " + this.puntuacion + " / " + this.meta, 20, 40);
  }

  pantallaGanaste() {
    if (musica && musica.isPlaying()) {
      musica.stop();
    }

    if (imgFinal) {
      image(imgFinal, 0, 0, width, height);
    }
    push();
    rectMode(CORNER);
    fill(0, 180);
    noStroke();
    rect(0, 0, width, height);
    pop();

    textAlign(CENTER, CENTER);
    textSize(26);
    fill(0, 255, 0);
    text("¡VICTORIA!", width / 2, 36);

    textSize(20);
    fill(255, 200, 0);
    text("=== TOP PLAYERS / POST-CRÉDITOS ===", width / 2, 82);

    textSize(16);
    fill(0, 255, 255);
    text("1ST  999900 PTS - FERRIN YEPEZ IVAN RAUL", width / 2, 126);
    text("2ND  850000 PTS - Di Salvo Valentino", width / 2, 160);

    stroke(255, 200, 0);
    line(150, 188, 650, 188);
    noStroke();

    textSize(14);
    fill(255);
    text("Materia: Introducción a la Programación para Medios Interactivos", width / 2, 218);
    text("Docente: Leonardo Garay", width / 2, 246);
    text("Comisión: 4", width / 2, 266);

    fill(255, 255, 0);
    textSize(13);
    text("Presiona 'R' para Reiniciar", width / 2, 312);

    this.dibujarBoton("Reiniciar", this.botonReiniciar, color(255, 200, 0));
  }

  pantallaPerdiste() {
    if (musica && musica.isPlaying()) {
      musica.stop();
    }

    if (imgFinal) {
      image(imgFinal, 0, 0, width, height);
    }
    push();
    rectMode(CORNER);
    fill(0, 180);
    noStroke();
    rect(0, 0, width, height);
    pop();

    textAlign(CENTER, CENTER);
    textSize(26);
    fill(255, 0, 0);
    text("GAME OVER", width / 2, 36);

    textSize(20);
    fill(255, 200, 0);
    text("=== TOP PLAYERS / POST-CRÉDITOS ===", width / 2, 82);

    textSize(16);
    fill(0, 255, 255);
    text("1ST  999900 PTS - FERRIN YEPEZ IVAN RAUL", width / 2, 126);
    text("2ND  850000 PTS - Di Salvo Valentino", width / 2, 160);

    stroke(255, 200, 0);
    line(150, 188, 650, 188);
    noStroke();

    textSize(14);
    fill(255);
    text("Materia: Introducción a la Programación para Medios Interactivos", width / 2, 218);
    text("Docente: Leonardo Garay", width / 2, 246);
    text("Comisión: 4", width / 2, 266);

    fill(255, 255, 0);
    textSize(13);
    text("Presiona 'R' para Reiniciar", width / 2, 312);

    this.dibujarBoton("Reiniciar", this.botonReiniciar, color(255, 200, 0));
  }

  comenzarJuego() {
    userStartAudio();
    this.estado = "jugando";

    if (musica && !musica.isPlaying()) {
      musica.setVolume(0.05);
      musica.loop();
    }
  }

  reiniciar() {
    this.puntuacion = 0;
    this.personaje = new Personaje(400, 330);
    this.enemigos = [];
    this.crearEnemigos();
    this.estado = "jugando";

    if (musica && !musica.isPlaying()) {
      musica.setVolume(0.05);
      musica.loop();
    }
  }

  clickMouse() {
    if (this.estado === "inicio" && this.sobreBoton(this.botonComenzar)) {
      this.comenzarJuego();
    } else if (
      (this.estado === "ganaste" || this.estado === "perdiste") &&
      this.sobreBoton(this.botonReiniciar)
    ) {
      this.reiniciar();
    }
  }

  teclaPresionada(keyCode) {
    if (this.estado === "jugando") {
      this.personaje.teclaPresionada(keyCode);
    } else if ((this.estado === "ganaste" || this.estado === "perdiste") && (key === 'r' || key === 'R')) {
      this.reiniciar();
    }
  }
}
