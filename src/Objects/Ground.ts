import * as ex from "excalibur"
import Character from "../Character"

export default class Ground extends ex.Actor {
    moving = false
    constructor(pos: ex.Vector, width: number) {
        super({
            pos,
            height: 64,
            width,
            color: ex.Color.Brown,
            z: 1
        })
    }

    start() {
        this.moving = true
    }

    stop() {
        this.moving = false
    }

    onCollisionStart(self: ex.Collider, other: ex.Collider, side: ex.Side, contact: ex.CollisionContact): void {
    }
}

