import * as ex from "excalibur";
export {};

declare global {
  type individuals = {
    color?: ex.Color;
    world: "Naruto" | "Bleach";
    height: number;
    width: number;
    pos: ex.Vector;
  };
}

