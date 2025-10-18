import * as ex from "excalibur";
import Ground from "./Objects/Ground.ts";
import LifeBar from "./Objects/LifeBar.ts";
import Enemy from "./Objects/Enemy.ts";
//Parar o movimento do player quando nenhuma tecla estiver ativa
export default class Character extends ex.Actor {
  life = 200;
  directionFocus = true;
  jumping = false;
  jumpingCount = 3;
  dashValidation = true;
  timerTrue = false;
  currentSpeed = 600;
  dashSpeed = 2200;
  colliding = false;
  collisionPoint = 0;
  moving = false;
  goingUp = false;
  ground = window.innerHeight;

  constructor({ color, pos, height, width, game }: individuals) {
    super({
      color,
      pos,
      height,
      width,
    });
  }

  drawLife(game: ex.Engine, size: number) {
    const barraDeVida = new LifeBar(
      ex.vec(0, 0),
      50,
      size / 2,
      ex.Vector.Zero,
    );
    game.add(barraDeVida);
  }

  leftMove(): void {
    this.vel.x = -this.currentSpeed;
    this.directionFocus = false;
    this.scale.x = -1;
    if (this.colliding && this.jumping == false) this.graphics.use("run");
    else {
      if (this.vel.y > 0) this.graphics.use("jumpDown");
      else this.graphics.use("jumpUp");
    }
  }

  rigthMove(): void {
    this.vel.x = this.currentSpeed;
    this.directionFocus = true;
    this.scale.x = 1;
    if (this.colliding && this.jumping == false) this.graphics.use("run");
    else {
      if (this.vel.y > 0) this.graphics.use("jumpDown");
      else this.graphics.use("jumpUp");
    }
  }

  jump(): void {
    this.jumpingCount--;
    this.goingUp = true;
    if (!this.jumping && this.jumpingCount > 0) {
      this.graphics.use("jumpUp");
      this.vel.y = -1000;
    }
  }

  dash(): void {
    if (this.dashValidation) {
      this.vel.x = this.directionFocus ? this.dashSpeed : -this.dashSpeed;
      setTimeout(() => {
        this.dashValidation = false;
        this.vel.x = 0;
        this.timerTrue = true;
      }, 250);
    } else if (
      !this.dashValidation &&
      this.timerTrue /*<-timerTrue-Talvez retirar depois parece não fazer nada*/
    ) {
      setTimeout(() => {
        this.dashValidation = true;
        this.timerTrue = false;
      }, 250);
    }
  }

  renovePosition() {
    if (this.colliding) {
      this.pos.y = this.ground - 121;
    }
  }

  gravity(): void {
    this.acc = ex.vec(0, 2000);
  }

  falling(): void {
    if (!this.colliding && this.vel.y > 0) {
      this.graphics.use("jumpDown");
      this.gravity();
    }
  }

  override onCollisionStart(_self: ex.Collider, other: ex.Collider): void {
    if (other.owner instanceof Ground) {
      this.colliding = true;
      console.log(
        "ldkajsldjaslk",
        this.colliding,
        other.owner instanceof Ground,
      );
      if (this.colliding) this.collisionPoint = this.pos.y;
      this.stop();
      this.jumpingCount = 3;
      this.goingUp = false;
      this.jumping = false;
    }

    if (other.owner instanceof Enemy) {
      this.drawLife()
    }
  }

  override onCollisionEnd(_self: ex.Collider, other: ex.Collider): void {
    this.colliding = false;
    if (other.owner instanceof Ground && this.colliding === false) {
      console.log("terminou");
      this.gravity();
    }
  }

  override onInitialize(): void {
    this.gravity();
    this.falling();
  }

  stop() {
    this.acc = ex.vec(0, 0);
    this.vel.y = 0;
  }
}
