// resources.ts
import * as ex from "excalibur";

export const Resources = {
  //Orochimaru
  Orochimaru: new ex.ImageSource(
    "../assets/Orochimaru/stay_orochimaru.png",
  ),
  OrochimaruRunning: new ex.ImageSource(
    "../assets/Orochimaru/orochimaro-running.png",
  ),
  OrochimaruJumpingUp: new ex.ImageSource(
    "../assets/Orochimaru/orochimaro-jumup.png",
  ),
  OrochimaruJumpingDown: new ex.ImageSource(
    "../assets/Orochimaru/200x_essapoha-removebg-preview.png",
  ),
  //Maps
  MapaAracaju: new ex.ImageSource(
    "../assets/Maps/Arcos_da_Orla.png",
  )

} as const;
