import * as ex from "excalibur";
import Ground from "./Ground";
import Character from "../Character";
import LifeBar from "./LifeBar";

class Enemy extends ex.Actor {
  collidingWithGround = false;
  collidingWithPlayer = false;
  collisionPoint = 0;
  ground = window.innerHeight;

  constructor(pos: ex.Vector) {
    super({
      color: ex.Color.Purple,
      pos: pos,
      height: 200,
      width: 200,
    });
  }

  damageTests() {}

  gravity(): void {
    this.acc = ex.vec(0, 2000);
  }

  stop(): void {
    this.vel.y = 0;
    this.acc.x = 0;
    this.acc.y = 0;
  }

  renovePosition() {
    if (this.collidingWithGround && this.collisionPoint != this.pos.x) {
      this.pos.y = this.ground -121;
    }
  }

  onPostUpdate(engine: ex.Engine, elapsed: number): void {
    this.renovePosition();
    if (this.collidingWithPlayer) {
    }
  }

  onCollisionStart(self: ex.Collider, other: ex.Collider): void {
    if (other.owner instanceof Character) {
      this.collidingWithPlayer = true;
    }

    if (other.owner instanceof Ground) {
      this.collisionPoint = this.pos.y;
      this.stop();
      this.collidingWithGround = true;
    }
  }
  onCollisionEnd(_self: ex.Collider, other: ex.Collider): void {
    if (other.owner instanceof Character) {
      this.collidingWithPlayer = false;
      other.owner.pos.y += -11;
    }
  }

  onInitialize(engine: ex.Engine): void {
    this.gravity();
  }
}

export default Enemy;
