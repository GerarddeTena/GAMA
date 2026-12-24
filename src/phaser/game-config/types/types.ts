import { Human } from '@/src/phaser/game-objects/player/human';
import { Cyborg } from '@/src/phaser/game-objects/player/cyborg';
import { Reptile } from '@/src/phaser/game-objects/player/reptile';
import { Enemy } from '../../game-objects/npc/base/enemy';

// Player types definition:

export type Player = Human | Cyborg | Reptile;
export type PlayerType = 'Human' | 'Cyborg' | 'Reptile';
export type NPC =  Enemy;
export type NPCType = 'Hans' | 'Skeleton' | 'Dragon';

// Player behaviour and animations configuration interfaces:

export interface AnimConfig {
    endFrame: number;
    frameRate: number;
    repeat?: number;
}

export interface PlayerConfig {
    player_prefix: string;
    health: number;
    walkSpeed: number;
    runSpeed: number;
    jumpVelocity: number;
    damageTaken: {
        Hans: number;
        Skeleton: number;
        Dragon: number;
    };
    anims: {
        idle: AnimConfig;
        walk: AnimConfig;
        jump: AnimConfig;
        run?: AnimConfig;
    };
}

// Menu configuration interface:

export interface KeyDisplayConfig {
    key: string;
    assetId: string;
    frameWidth: number;
    frameHeight: number;
    offsetX: number;
    offsetY: number;
}

// BaseLevel configuration interface:

export type PlayerFactory = Record<PlayerType, new (scene: Phaser.Scene, x: number, y: number) => Player>;
