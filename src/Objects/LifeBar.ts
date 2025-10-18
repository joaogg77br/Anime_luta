import * as ex from "excalibur";

class LifeBar extends ex.Actor {
  constructor(
    pos: ex.Vector,
    height: number,
    width: number,
    anchor: ex.Vector,
  ) {
    super({
      color: ex.Color.Red,
      pos,
      height,
      width,
      anchor,
    });
  }
}

export default LifeBar;
