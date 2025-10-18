import * as ex from "excalibur";
const orochimaruImage = new ex.ImageSource(
  "../../assets/Orochimaru/Screenshot_38-removebg-preview.png",
);

const orochimaruRuning = new ex.ImageSource(
  "../../assets/Orochimaru/orochimaro-running.png",
);

const orichimaruSprite = orochimaruImage.toSprite();
const orichimaruSpriteRuning = orochimaruRuning.toSprite();

export { orichimaruSprite,orichimaruSpriteRuning };
