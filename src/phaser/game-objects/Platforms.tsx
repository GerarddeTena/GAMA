import Phaser from 'phaser';
type PhaserChildrenTypeOptions = Phaser.GameObjects.GameObject[] | Phaser.Types.GameObjects.Group.GroupConfig | Phaser.Types.GameObjects.Group.GroupCreateConfig; 
export class Platforms extends Phaser.Physics.Arcade.StaticGroup {
    number;
    constructor(world: Phaser.Physics.Arcade.World, scene: Phaser.Scene, children: PhaserChildrenTypeOptions , spriteArray: Phaser.Physics.Arcade.Sprite [], number: number) {
        super(world, scene, children);
        this.scene = scene;
        this.number = number;
        spriteArray.forEach(sprite => this.create(sprite.x, sprite.y, sprite.key));
    }
}