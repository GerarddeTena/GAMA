import Phaser from 'phaser';
import { LoadAudio, LoadKeyBoard } from "../game-objects/Loader";
import { KeyBoard } from "../game-objects/kb-keys/keyboard";
import { KeyDisplayConfig } from "@game-config/types/types";

const OFFSET = 50;

const KEY_CONFIGS: readonly KeyDisplayConfig[] = [
    { key: "A", assetId: "", frameWidth: 32, frameHeight: 32, offsetX: -1.5 * OFFSET, offsetY: 0 },
    { key: "D", assetId: "", frameWidth: 32, frameHeight: 32, offsetX: 1.5 * OFFSET, offsetY: 0 },
    { key: "Shift", assetId: "", frameWidth: 48, frameHeight: 32, offsetX: -1.25 * OFFSET, offsetY: 1.25 * OFFSET },
    { key: "Space", assetId: "", frameWidth: 64, frameHeight: 32, offsetX: 1.0 * OFFSET, offsetY: 1.25 * OFFSET },
];

const GAME_DESCRIPTION = [
    'In a dystopian world ruled by an evil tyrant known as "The Bald One," three heroes emerge to fight for freedom.',
    "Alex, a resourceful human, Cyron, a rebellious cyborg, and Zarnak, a fierce reptilian warrior, each driven by loss and a desire for justice.",
    "Together, they lead a resistance to dismantle The Bald One's regime, facing deadly traps, mutated creatures, and cybernetic soldiers.",
    "Join their perilous journey and fight for liberation in this thrilling adventure.",
].join(" ");

export class Menu extends Phaser.Scene {
    private audioMenu: Phaser.Sound.BaseSound | null = null;
    constructor() {
        super({ key: 'Menu' });
    }

    preload() {
        const menuAudio = new LoadAudio(this);
        menuAudio.loadAudio('MenuAudio', 'Menu');

        const keyBoard = new LoadKeyBoard(this);
        for (const keyConfig of KEY_CONFIGS) {
            keyBoard.loadKeyBoard(keyConfig.key, keyConfig.assetId, keyConfig.frameWidth, keyConfig.frameHeight);
        }
    }
    create(): void {

        const { centerX, centerY } = this.cameras.main;

        this.createUI(centerX, centerY);
        this.createKeyIcons(centerX, centerY);
        this.setupAudio();
        this.setupTransition();
    }

    private createUI(centerX: number, centerY: number): void {
        this.add
            .text(centerX, centerY - OFFSET * 4, "MAIN MENU", {
                fontFamily: "BlockKie",
                fontSize: "200px",
                color: "#ffffff",
            })
            .setOrigin(0.5)
            .setTint(0xff00ff, 0xff00ff, 0x0000ff, 0x0000ff);

        this.add
            .text(centerX, centerY + OFFSET * 3, "Press Enter to Start", {
                fontFamily: "Arial",
                fontSize: "32px",
                color: "#ffffff",
            })
            .setOrigin(0.5);

        this.add
            .text(centerX, centerY + OFFSET * 5, GAME_DESCRIPTION, {
                fontFamily: "Arial",
                fontSize: "16px",
                color: "#ffffff",
                align: "center",
                wordWrap: { width: 700 },
            })
            .setOrigin(0.5);
    }
    
    private createKeyIcons(centerX: number, centerY: number): void {
        for (const cfg of KEY_CONFIGS) {
            const keySprite = new KeyBoard(
                this,
                centerX + cfg.offsetX,
                centerY + cfg.offsetY,
                cfg.key,
                0
            ).setScale(2);

            keySprite.play(cfg.key);
        }
    }
    private setupAudio(): void {
        this.audioMenu = this.sound.add("MenuAudio", { volume: 0.02, loop: true });
        this.audioMenu.play();

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.audioMenu?.stop();
        });
    }

    private setupTransition(): void {
        this.input.keyboard?.once("keydown-ENTER", () => {
            this.cameras.main.fadeOut(1000, 0, 0, 0);
        });

        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
            this.scene.start("Select_Character");
        });
    }
}

