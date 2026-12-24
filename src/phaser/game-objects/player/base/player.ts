import Phaser from "phaser";
import { Enemy } from "../../npc/base/enemy";
import { PlayerConfig } from "@game-config/types/types";




export abstract class Player extends Phaser.Physics.Arcade.Sprite {
    declare body: Phaser.Physics.Arcade.Body;

    playerHealth: number;
    currentAnim: string | null = null;
    isInvulnerable: boolean = false;
    protected config: PlayerConfig;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        texture: string | Phaser.Textures.Texture,
        config: PlayerConfig,
        frame?: string | number
    ) {
        super(scene, x, y, texture, frame);
        this.config = config;
        this.playerHealth = config.health;

        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.body.setGravityY(300);

    }

    createAnimations(): void {
        const { player_prefix, anims } = this.config;
    }

    handleAnimations(
        keys: Phaser.Input.Keyboard.Key[],
        cursors: Phaser.Types.Input.Keyboard.CursorKeys
    ): void {
    }

    handlePlayerHit(enemy: Enemy, livesText: Phaser.GameObjects.Text): void {

    }

    protected feedbackHit(): void {
        this.scene.tweens.add({
            targets: this,
            alpha: 0,
            ease: 'Linear',
            duration: 100,
            repeat: 5,
            yoyo: true,
            onComplete: () => {
                this.setAlpha(1); 
                this.isInvulnerable = false;
            }

        });
    }

    protected playAnim(suffix: string, ignoreIfPlaying = true): void {
        const key = `${this.config.player_prefix}_${suffix}`;
        if (this.currentAnim !== key) {
            this.anims.play(key, ignoreIfPlaying);
            this.currentAnim = key;
        }
    }
}