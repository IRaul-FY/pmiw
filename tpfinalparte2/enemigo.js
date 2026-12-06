class Enemigo {
  constructor() {
    this.posX = random(50, 750);
    this.posY = random(-200, -50);
    this.vel = 1.5;

    this.cuadroActual = 0;
    this.contadorAnim = 0;

    this.balas = [];
    for (let i = 0; i < 4; i++) {
      this.balas.push(new Bala(-100, -100, true));
    }
    this.cooldownDisparo = floor(random(60, 140));
  }

  mover() {
    this.posY += this.vel;
    if (this.posY > 420) {
      this.reaparecer();
    }
  }

  animar() {
    this.contadorAnim++;
    if (this.contadorAnim >= 8) {
      this.contadorAnim = 0;
      this.cuadroActual++;
      if (this.cuadroActual >= spritesEnemigo.length) {
        this.cuadroActual = 0;
      }
    }
  }

  reaparecer() {
    this.posY = random(-200, -50);
    this.posX = random(50, 750);
  }

  actualizarDisparo(objetivoX, objetivoY) {
    // Solo dispara si está dentro de la pantalla visible
    if (this.posY > 0 && this.posY < height - 40) {
      this.cooldownDisparo--;
      if (this.cooldownDisparo <= 0) {
        this.disparar(objetivoX, objetivoY);
        this.cooldownDisparo = floor(random(90, 160));
      }
    }

    for (let i = 0; i < this.balas.length; i++) {
      this.balas[i].dibujar();
    }
  }

  disparar(objetivoX, objetivoY) {
    for (let i = 0; i < this.balas.length; i++) {
      if (!this.balas[i].disparada) {
        this.balas[i].posX = this.posX;
        this.balas[i].posY = this.posY + 15;
        this.balas[i].lanzarHacia(objetivoX, objetivoY, 3.5);
        break;
      }
    }
  }

  dibujar(objetivoX, objetivoY) {
    this.animar();

    push();
    imageMode(CENTER);
    image(spritesEnemigo[this.cuadroActual], this.posX, this.posY, 36, 48);
    pop();

    this.mover();

    if (objetivoX !== undefined && objetivoY !== undefined) {
      this.actualizarDisparo(objetivoX, objetivoY);
    }
  }
}
