import { Enemy } from './base/enemy.js';

export class Dragon extends Enemy {
    constructor(scene: Phaser.Scene, x: number, y: number, texture: string, frames: string | number) {

        super(scene, x, y, texture, frames);

        scene.anims.create({
            key: 'dragon',
            frames: scene.anims.generateFrameNumbers('dragon', { start: 0, end: 7 }),
            frameRate: 10,
            repeat: -1
        });

        scene.anims.create({
            key: 'dragon_attack',
            frames: scene.anims.generateFrameNumbers('dragon_attack', { start: 0, end: 20 }),
            frameRate: 10,
            repeat: -1
        });

        this.play('dragon');
    }
}
