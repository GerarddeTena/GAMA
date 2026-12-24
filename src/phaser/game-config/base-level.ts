import { Human } from "@/src/phaser/game-objects/player/human";
import { Cyborg } from "@/src/phaser/game-objects/player/cyborg";
import { Reptile } from "@/src/phaser/game-objects/player/reptile";
import { Player, PlayerFactory, PlayerType} from '@game-config/types/types';
import { Enemy } from '@/src/phaser/game-objects/npc/base/enemy';

const PLAYER_FACTORY: PlayerFactory = {
    Human,
    Cyborg,
    Reptile,
};

export abstract class Base_Level extends Phaser.Scene {
    protected player!: Player;
    protected platforms!: Phaser.Physics.Arcade.StaticGroup;
    protected enemies!: Phaser.Physics.Arcade.Group;
    protected cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    protected keys!: [Phaser.Input.Keyboard.Key, Phaser.Input.Keyboard.Key];

    protected scoreText?: Phaser.GameObjects.Text;
    protected livesText?: Phaser.GameObjects.Text;
    protected score: number = 0;
    protected isTransitioning: boolean = false;

    protected abstract nextSceneKey: string;
    protected abstract createLevelMap(): void;
    protected abstract spawnEnemies(): void;

    constructor(key: string) {
        super({ key });
    }

    create(): void {
        this.isTransitioning = false;
        this.score = (this.registry.get('score') as number) ?? 0;

        this.setupInputs();
        this.platforms = this.physics.add.staticGroup();
        this.enemies = this.physics.add.group();

        this.createLevelMap();
        this.createPlayer();
        this.spawnEnemies();
        this.setupPhysics();
        this.setupCamera();
        this.setupEvents();
    }

    update(): void {
      if(this.isTransitioning) return;

      this.player.handleAnimations(this.keys, this.cursors);

      for(const child of this.enemies.getChildren()) {
        const enemy = child as Enemy;
        
        if(enemy.active) {
          enemy.updateBehavior(this.player);
        }
      }

      if(this.player.playerHealth <= 0) {
        this.triggerTransition('Game_Over');
      }
    }

    private setupInputs(): void {
        const kb = this.input.keyboard!;
        this.cursors = kb.createCursorKeys();
        this.keys = [
            kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        ];
    }

    private createPlayer(): void {
        const selected = (this.registry.get("Character Selected") as PlayerType) ?? "Human";
        const PlayerClass = PLAYER_FACTORY[selected] ?? Human;

        this.player = new PlayerClass(this, 100, 550);
        this.player.setCollideWorldBounds(true);
        this.player.setBounce(0.1);
        this.player.createAnimations();
    }

    private setupPhysics(): void {
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);

        this.physics.add.overlap(this.player, this.enemies, (playerObj, enemyObj) => {
            this.handleCombatOverlap(playerObj as Player, enemyObj as Enemy);
        });
    }

    private setupCamera(): void {
        this.cameras.main.startFollow(this.player, true, 0.05, 0.05);
    }

    private setupEvents(): void {
        const onDestroyed = () => {
            this.score += 50;
            this.registry.set("score", this.score);
            this.scoreText?.setText(`Score: ${this.score}`);
            localStorage.setItem("score", this.score.toString());

            if (this.enemies.countActive(true) === 0) {
                this.triggerTransition(this.nextSceneKey, 3000);
            }
        };

        this.events.on("characterDestroyed", onDestroyed);
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.events.off("characterDestroyed", onDestroyed);
        });
    }

    private handleCombatOverlap(player: Player, enemy: Enemy): void {
        if (!enemy.active || !enemy.body!.enable) return;

        const isStomping =
            player.body.velocity.y > 0 &&
            player.body.bottom <= enemy.body!.top + 16;

        if (isStomping) {
            player.body.setVelocityY(-300); 
            enemy.takeDamage();
            return;
        }

        player.handlePlayerHit(enemy, this.livesText!);
    }

    private triggerTransition(target: string, delayMs = 0): void {
        if (this.isTransitioning) return;
        this.isTransitioning = true;

        const go = () => this.scene.transition({ target, duration: 1000 });
        if (delayMs > 0) {
            this.time.delayedCall(delayMs, go);
        } else {
            go();
        }
    }
}