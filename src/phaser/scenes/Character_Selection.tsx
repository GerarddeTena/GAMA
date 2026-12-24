import { LoadAudio, LoadSprites } from "../game-objects/Loader.js";

export type CharacterKey = "Human" | "Cyborg" | "Reptile";

interface CharacterOption {
    key: CharacterKey;
    label: string;
    texture: string;
}

interface CharacterCard {
    option: CharacterOption;
    sprite: Phaser.GameObjects.Sprite;
    text: Phaser.GameObjects.Text;
}

const CHARACTER_OPTIONS: readonly CharacterOption[] = [
    { key: "Human", label: "Human", texture: "human_Idle" },
    { key: "Cyborg", label: "Cyborg", texture: "cyborg_Idle" },
    { key: "Reptile", label: "Reptile", texture: "reptile_Idle" },
];

const SPACING = 150;
const HIGHLIGHT_TINT = 0xff0000;

export class Select_Character extends Phaser.Scene {
    private audioSelection?: Phaser.Sound.BaseSound;
    private cards: CharacterCard[] = [];
    private selectedIndex = 0;
    private isConfirming = false;

    constructor() {
        super({ key: "Select_Character" });
    }

    preload(): void {
        new LoadAudio(this).loadAudio("selectMenuAudio", "AudioBoss");
        new LoadSprites(this).loadAllSprites();
    }

    create(): void {
        this.selectedIndex = 0;
        this.isConfirming = false;
        this.cards = [];

        const { centerX, centerY } = this.cameras.main;

        this.setupAudio();
        this.createUI(centerX, centerY);
        this.createCharacterCards(centerX, centerY);
        this.setupInputs();

        this.updateSelection();
    }

    private setupAudio(): void {
        this.audioSelection = this.sound.add("selectMenuAudio", { volume: 0.02, loop: true });
        this.audioSelection.play();

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.audioSelection?.stop();
        });
    }

    private createUI(centerX: number, centerY: number): void {
        this.add
            .text(centerX, centerY - 200, "Select Your Character", {
                fontFamily: "Arial",
                fontSize: "32px",
                color: "#ffffff",
            })
            .setOrigin(0.5);

        this.add
            .text(centerX, centerY + 200, "Use A and D to navigate, ENTER to select", {
                fontFamily: "Arial",
                fontSize: "20px",
                color: "#ffffff",
            })
            .setOrigin(0.5);
    }

    private createCharacterCards(centerX: number, centerY: number): void {
        const startX = centerX - ((CHARACTER_OPTIONS.length - 1) * SPACING) / 2;

        this.cards = CHARACTER_OPTIONS.map((option, index) => {
            const x = startX + index * SPACING;

            const sprite = this.add
                .sprite(x, centerY, option.texture)
                .setScale(2)
                .setInteractive({ useHandCursor: true });

            const text = this.add
                .text(x, centerY + 100, option.label, {
                    fontFamily: "Arial",
                    fontSize: "24px",
                    color: "#ffffff",
                })
                .setOrigin(0.5);

            sprite.on("pointerdown", () => {
                if (this.isConfirming) return;
                this.selectedIndex = index;
                this.updateSelection();
            });

            return { option, sprite, text };
        });
    }

    private setupInputs(): void {
        const kb = this.input.keyboard;
        if (!kb) return;

        kb.on("keydown-A", () => this.moveSelection(-1));
        kb.on("keydown-D", () => this.moveSelection(1));
        kb.once("keydown-ENTER", () => this.confirmSelection());
    }

    private moveSelection(delta: number): void {
        if (this.isConfirming) return;

        const next = Phaser.Math.Clamp(this.selectedIndex + delta, 0, this.cards.length - 1);
        if (next !== this.selectedIndex) {
            this.selectedIndex = next;
            this.updateSelection();
        }
    }

    private updateSelection(): void {
        this.cards.forEach(({ sprite, text }, index) => {
            if (index === this.selectedIndex) {
                sprite.setTint(HIGHLIGHT_TINT);
                text.setTint(HIGHLIGHT_TINT);
            } else {
                sprite.clearTint();
                text.clearTint();
            }
        });
    }

    private confirmSelection(): void {
        if (this.isConfirming) return;
        this.isConfirming = true;

        const chosen = this.cards[this.selectedIndex].option.key;
        this.registry.set("Character Selected", chosen);

        this.cameras.main.fadeOut(1000, 0, 0, 0);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
            this.scene.start("Level1");
        });
    }
}