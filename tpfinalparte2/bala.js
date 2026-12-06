class Bala {
  constructor(posX, posY, esEnemiga = false) {
    this.posX = posX;
    this.posY = posY;
    this.velX = 0;
    this.velY = -7;
    this.esEnemiga = esEnemiga;
    this.disparada = false;
  }

  lanzarHacia(objetivoX, objetivoY, velocidad = 3.5) {
  let dx = objetivoX - this.posX;
  let dy = objetivoY - this.posY;
  let distancia = dist(this.posX, this.posY, objetivoX, objetivoY);

  if (distancia > 0) {
    this.velX = (dx / distancia) * velocidad;
    this.velY = (dy / distancia) * velocidad;
  }
  this.disparada = true;
}

  dibujar() {
    if (this.disparada) {
      if (this.esEnemiga) {
        fill(255, 80, 50);
      } else {
        fill(255, 255, 0);
      }
      noStroke();
      ellipse(this.posX, this.posY, 8, 8);
      this.mover();
    }
  }

  mover() {
    this.posX += this.velX;
    this.posY += this.velY;

    if (
      this.posY < -10 ||
      this.posY > height + 10 ||
      this.posX < -10 ||
      this.posX > width + 10
    ) {
      this.disparada = false;
    }
  }
}
