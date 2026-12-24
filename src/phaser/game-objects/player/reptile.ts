import { Player } from './base/player';
import { PlayerConfig } from '@game-config/types/types';
import { Enemy } from '../npc/base/enemy';

const REPTILE_CONFIG: PlayerConfig = {
    player_prefix: 'reptile',
    health: 1000,
    walkSpeed: 150,
    runSpeed: 300,
    jumpVelocity: 560,
    damageTaken: {
        Hans: 200,
        Skeleton: 60,
        Dragon: 25,
    },
    anims: {
        idle: { endFrame: 4, frameRate: 6, repeat: -1 },
        walk: { endFrame: 8, frameRate: 9, repeat: -1 },
        jump: { endFrame: 4, frameRate: 5, repeat: 0 },
    },
};

export class Reptile extends Player {
    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 'reptile_Idle', REPTILE_CONFIG);
    }
    createAnimations(): void {
        const { player_prefix, anims } = this.config;

        this.scene.anims.create({
            key: `${player_prefix}_Idle`,
            frames: this.scene.anims.generateFrameNumbers(`${player_prefix}_Idle`, { start: 0, end: anims.idle.endFrame }),
            frameRate: anims.idle.frameRate,
            repeat: anims.idle.repeat,
        });

        this.scene.anims.create({
            key: `${player_prefix}_Walk`,
            frames: this.scene.anims.generateFrameNumbers(`${player_prefix}_Walk`, { start: 0, end: anims.walk.endFrame }),
            frameRate: anims.walk.frameRate,
            repeat: anims.walk.repeat,
        });

        this.scene.anims.create({
            key: `${player_prefix}_Jump`,
            frames: this.scene.anims.generateFrameNumbers(`${player_prefix}_Jump`, { start: 0, end: anims.jump.endFrame }),
            frameRate: anims.jump.frameRate,
            repeat: anims.jump.repeat,
        });
    }

    handleAnimations(keys: Phaser.Input.Keyboard.Key[], cursors: Phaser.Types.Input.Keyboard.CursorKeys): void {

        const onGround = this.body.blocked.down || this.body.touching.down;
        const isRunning = cursors.shift.isDown;

        const direction = Number(keys[1].isDown) - Number(keys[0].isDown);
        const speed = isRunning ? this.config.runSpeed : this.config.walkSpeed;

        this.body.setVelocityX(direction * speed);
        if (direction !== 0) {
            this.flipX = direction < 0;
        }

        const jumping = cursors.space.isDown && onGround;
        if (jumping) {
            this.body.setVelocityY(this.config.jumpVelocity);
        }

        this.resolveAnimation(onGround && !jumping, direction !== 0, isRunning);
    }

    handlePlayerHit(enemy: Enemy, livesText: Phaser.GameObjects.Text): void {
        const damage = this.config.damageTaken[enemy.constructor.name as keyof typeof this.config.damageTaken] || 0;
        this.playerHealth -= damage;

        livesText.setText('Lives: ' + this.playerHealth);
        this.feedbackHit();
        this.isInvulnerable = true;
        this.scene.time.addEvent({
            delay: 1000,
            callback: () => {
                this.isInvulnerable = false;
            }
        });
    }


    private resolveAnimation(onGround: boolean, moving: boolean, running: boolean) {
        if (!onGround) {
            this.playAnim('Jump');
            return;
        }
        if (!moving) {
            this.playAnim('Idle');
            return;
        }
        const suffix = running ? 'Run' : 'Walk';
        this.playAnim(suffix);
    }
}

