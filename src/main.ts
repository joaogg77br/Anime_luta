import * as ex from "excalibur";
import Ground from "./Objects/Ground.ts";
import playerOne from "./Player1.ts";
import { Resources } from "./resouces.ts";
import Enemy from "./Objects/Enemy.ts";

const windowWidth = window.innerWidth;
const windowHeight = window.innerHeight;

const game = new ex.Engine({
  width: windowWidth,
  height: windowHeight,
  backgroundColor: ex.Color.Black,
  pixelArt: true,
  pixelRatio: 2,
  displayMode: ex.DisplayMode.FitScreen,
});

const inimigoTeste = new Enemy(ex.vec(1000, 400));

const defaultGround = new Ground(ex.vec(0, windowHeight), windowWidth * 2);
const loader = new ex.Loader(Object.values(Resources));

playerOne.drawLife(game, windowWidth);
game.add(defaultGround);
game.add(inimigoTeste);
game.add(playerOne);

game.start(loader).then(() => {
  const backgroundActor = new ex.Actor({
    x: 0,
    y: 0,
    width: game.screen.resolution.width,
    height: game.screen.resolution.height,
    anchor: ex.Vector.Zero,
  });

  backgroundActor.z = -99;

  const backgroundSprite = Resources.MapaAracaju.toSprite();
  backgroundSprite.destSize = {
    width: game.screen.resolution.width,
    height: windowHeight,
  };
  backgroundActor.graphics.use(backgroundSprite);
  game.currentScene.add(backgroundActor);
});
