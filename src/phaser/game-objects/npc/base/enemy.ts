import Phaser from "phaser";
import type { Player } from "@/src/phaser/game-config/types/types";

export interface EnemyConfig {
    texture: string;
    frame?: number | string;
    health: number;
    points: number;
    attackRange?: number;
    anims: {
        walk: string;
        attack: string;
        death: string;
    };
}

export abstract class Enemy extends Phaser.Physics.Arcade.Sprite {
    declare body: Phaser.Physics.Arcade.Body;

    protected config: EnemyConfig;
    protected health: number;
    private isDying = false;

    constructor(scene: Phaser.Scene, x: number, y: number, config: EnemyConfig) {
        super(scene, x, y, config.texture, config.frame);
        this.config = config;
        this.health = config.health;

        scene.add.existing(this);
        scene.physics.add.existing(this);
    }

    updateBehavior(player: Player): void {
        if (this.isDying || !this.anims) return;

        const range = this.config.attackRange ?? 100;
        const inAttackRange = Math.abs(player.x - this.x) < range;

        const animKey = inAttackRange ? this.config.anims.attack : this.config.anims.walk;
        this.anims.play(animKey, true);
        this.setFlipX(this.x > player.x);
    }

    takeDamage(amount = 1): void {
        if (this.isDying) return;

        this.health -= amount;
        if (this.health <= 0) {
            this.die();
        }
    }

    private die(): void {
        this.isDying = true;
        this.body.enable = false; 
        this.anims.play(this.config.anims.death, true);
        this.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
            this.scene.events.emit("characterDestroyed", this.config.points);
            this.destroy();
        });
    }
}