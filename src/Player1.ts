import Orochimaru from "./Characters/Orochimaru";
import * as ex from "excalibur";

class Player1 extends Orochimaru {
  constructor({ height, width, pos, world }: individuals) {
    super({
      height,
      width,
      pos,
      world,
    });
  }

  override onPostUpdate(engine: ex.Engine, elapsed: number): void {
    this.falling();
    const keys = engine.input.keyboard.getKeys();
    this.renovePosition();

    if (engine.input.keyboard.isHeld(ex.Keys.A)) {
      this.leftMove();
      this.moving = true;
    } else if (engine.input.keyboard.isHeld(ex.Keys.D)) {
      this.rigthMove();
      this.moving = true;
      if (this.colliding) this.graphics.use("run");
    } else if (engine.input.keyboard.isHeld(ex.Keys.L)) {
      this.moving = true
      this.dash();
      console.log(this.vel.x, "dashando");
    }else this.moving = false;

    if (this.moving == false) {
      this.vel.x = 0;
      if (this.colliding) this.graphics.use("stay");
      else if (!this.goingUp) this.graphics.use("jumpDown");
      if (this.goingUp && this.vel.y < 0) this.graphics.use("jumpUp");
      this.moving = false;
    }
  }

  override onPreUpdate(engine: ex.Engine, elapsed: number): void {
    if (engine.input.keyboard.wasPressed(ex.Keys.K)) {
      this.jump();
    }
  }
  //termina  aqui boy
}

const playerOne = new Player1({
  height: 200,
  width: 200,
  pos: ex.vec(100, 100),
  world: "Naruto",
  color: ex.Color.Purple,
});

export default playerOne;
