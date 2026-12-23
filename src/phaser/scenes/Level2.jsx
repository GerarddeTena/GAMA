import {Loader, LoadSprites} from "../game-objects/Loader.jsx";
import {Platforms} from "../game-objects/Platforms.jsx";
import {Hans} from "../game-objects/npc/Hans.js";
import {Skeleton} from "../game-objects/npc/Skeleton.js";
import {Dragon} from "../game-objects/npc/Dragon.js";
import {followPlayer} from "../game-config/NPCLogic.jsx";
import {Base_Level} from "../game-config/Base_Level.jsx";


export class Level2 extends Base_Level {
    constructor() {
        super('Level2');
    }

    preload() {
        const loader = new Loader(this);
        const spriteLoad = new LoadSprites(this);

        loader.loadImage("Subway","ghll0azbxumgv6e4cppl");
        loader.loadImage("block","yyqs5t9kle0fubudlxp3");
        spriteLoad.loadAllSprites();
    }

    create() {
        const CENT_X = this.cameras.main.centerX;
        const CENT_Y = this.cameras.main.centerY;
        const Rand = (n) => Math.floor(Math.random() * n);
        this.add.image(CENT_X - 100, CENT_Y + 150, "Subway");

        this.platforms = new Platforms(this.physics.world, this, null, [
            {x: 250, y: 600, key: 'block'}, {x: 600, y: 500, key: 'block'},
            {x: 450, y: 600, key: 'block'}, {x: 850, y: 500, key: 'block'}
        ]);
        super.create();


        const characters = [
            {name: 'hans', class: Hans, x: Rand(1800), y: 500, key: 'hans_Idle', scale: 1.5, pushable: false},
            {name: 'skeleton', class: Skeleton, x: Rand(1800), y: 550, key: 'skeleton_Idle', pushable: false},
            {name: 'skeleton', class: Skeleton, x: Rand(1800), y: 550, key: 'skeleton_Idle', pushable: false},
            {name: 'skeleton', class: Skeleton, x: Rand(1800), y: 550, key: 'skeleton_Idle', pushable: false},
            {name: 'dragon', class: Dragon, x: Rand(1800), y: 550, key: 'dragon', scale: 2, pushable: false},
            {name: 'dragon', class: Dragon, x: Rand(1800), y: 550, key: 'dragon', scale: 2, pushable: false},
            {name: 'dragon', class: Dragon, x: Rand(1800), y: 550, key: 'dragon', scale: 2, pushable: false}
        ];

        this.npcCharacters = [];
        this.characterMap = new Map();

        characters.forEach(config => {
            const character = new config.class(this, config.x, config.y, config.key, 10);
            character.hits = 0;
            if (config.scale) character.setScale(config.scale);
            if (config.pushable !== undefined) character.setPushable(config.pushable);
            this.physics.add.collider(character, this.platforms);

            if (config.name === 'hans') {
                this.hans = character;
            } else if (config.name === 'skeleton') {
                this.skeleton = character;
            } else if (config.name === 'dragon') {
                this.dragon = character;
            }

            this.characterMap.set(character, {
                attackAnim: `${config.name}_Attack`,
                walkAnim: `${config.name}_Walk`,
                deathAnim: `${config.name}_Death`
            });
            this.npcCharacters.push(character);
        });

        this.npcCharacters.forEach(npc => {
            this.physics.add.collider(this.player, npc);
            this.npcCharacters.forEach(otherNpc => {
                if (npc !== otherNpc) {
                    this.physics.add.collider(npc, otherNpc);
                }
            });
        });

        this.npcCharacters.forEach(npc => {
            if (npc !== null) {
                followPlayer.call(this, npc, this.player, 150, `${npc.name}_Walk`, `${npc.name}_Idle`, `${npc.name}_Jump`);
            }

        });

        this.livesText = this.add.text(CENT_X, CENT_Y, `Health: ${this.player.playerHealth}`, {font: '32px blockKie'});
        this.livesText.setTint(0xff0000, 0xff0000, 0x0000ff, 0x0000ff);
        this.livesText.setPosition(this.player.x, this.player.y - 300);
        this.livesText.setScrollFactor(0);

        this.scoreText = this.add.text(CENT_X, CENT_Y - 100, 'score: 0', {fontSize: '32px blockKie'});
        this.scoreText.setTint(0xff00ff, 0xff00ff, 0x0000ff, 0x0000ff);
        this.scoreText.setPosition(this.player.x, this.player.y - 400);
        this.scoreText.setScrollFactor(0);

        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.launch('PauseMenu');
            this.scene.pause(this);
        });

    }

    update() {
        super.update();
        super.nextLevel('Level3');
        super.gameOver('Menu');

    }
}