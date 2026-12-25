import { Player } from '@game-config/types/types';

export class followPlayer {

    time: Phaser.Time.Clock;
    
    constructor(sprite: Phaser.Physics.Arcade.Sprite, player: Player, velocity: number, walkAnim: string, idleAnim: string, jumpAnim: Phaser.Animations.Animation) {
        
        this.time = sprite.scene.time;

        if (sprite !== null) {
            sprite.setCollideWorldBounds(true);
            sprite.setBounce(0.2, 0);
        }

        this.time.addEvent({
            delay: 1500,
            callback: () => {

                if (sprite && sprite.body && player.y < sprite.y - 100 && player.x < sprite.x + 100 && sprite.body.blocked.down && sprite.anims.currentAnim !== jumpAnim) {
                    sprite.setVelocityY(-500);
                    sprite.setAccelerationX(player.x < sprite.x ? -velocity : velocity);
                    sprite.anims.play(jumpAnim, true);
                    sprite.setFlipX(sprite.x < player.x);
                }
                else if (sprite && sprite.body && player.x > sprite.x) {
                    sprite.setVelocityX(velocity);
                    sprite.setFlipX(false);
                    sprite.anims.play(walkAnim);
                }
                else if (sprite && sprite.body && player.x < sprite.x) {
                    sprite.setVelocityX(-velocity);
                    sprite.setFlipX(true);
                    sprite.anims.play(walkAnim);
                }
                else if (sprite && sprite.body) {
                    sprite.setVelocityX(0);
                    sprite.anims.play(idleAnim);
                }


            },
            loop: true,
        });
    }
}