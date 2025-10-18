import * as ex from "excalibur";
import Character from "../Character";
import { Resources } from "../resouces";

//Altura, Habilidades, pixel art, animações
export default class Orochimaru extends Character {
  //Jump
  spriteJumpUp = ex.SpriteSheet.fromImageSource({
    image: Resources.OrochimaruJumpingUp,
    grid: {
      rows: 1,
      columns: 2,
      spriteWidth: 150,
      spriteHeight: 180,
    },
  });

  spriteJumpDown = ex.SpriteSheet.fromImageSource({
    image: Resources.OrochimaruJumpingDown,
    grid: {
      rows: 1,
      columns: 2,
      spriteWidth: 150,
      spriteHeight: 200,
    },
  });

  //Run
  spriteRunning = ex.SpriteSheet.fromImageSource({
    image: Resources.OrochimaruRunning,
    grid: {
      rows: 1,
      columns: 3,
      spriteWidth: 190,
      spriteHeight: 190,
    },
  });

  //Stay
  spriteStay = ex.SpriteSheet.fromImageSource({
    image: Resources.Orochimaru,
    grid: {
      rows: 1,
      columns: 4,
      spriteWidth: 102,
      spriteHeight: 250,
    },
  });

  //Animations
  orichimaruRunning = ex.Animation.fromSpriteSheet(
    this.spriteRunning,
    [0, 1, 2],
    100,
    ex.AnimationStrategy.Loop,
  );

  orochimaruJumpUp = ex.Animation.fromSpriteSheet(
    this.spriteJumpUp,
    [0, 1],
    100,
    ex.AnimationStrategy.Loop,
  );

  orochimaruJumpDown = ex.Animation.fromSpriteSheet(
    this.spriteJumpDown,
    [0, 1],
    100,
    ex.AnimationStrategy.Loop,
  );
  orochimaruStay = ex.Animation.fromSpriteSheet(
    this.spriteStay,
    [0, 1],
    110,
    ex.AnimationStrategy.Loop,
  );

  //Animation name
  spriteRun = this.graphics.add("run", this.orichimaruRunning);
  spriteJumpU = this.graphics.add("jumpUp", this.orochimaruJumpUp);
  spriteJumpD = this.graphics.add("jumpDown", this.orochimaruJumpDown);

  spriteStayOrochimaru = this.graphics.add("stay", this.orochimaruStay);

  constructor({ height, width, pos, world }: individuals) {
    super({ color: ex.Color.Purple, pos, width, height, world });
  }

  override onInitialize(): void {
    this.gravity();

    this.graphics.use("stay");
  }
}
