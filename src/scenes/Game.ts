import { Scene } from 'phaser';
import MergedInput, { Player } from 'phaser3-merged-input';
import { InputController } from '../controller/InputController';
import { FFighter } from '../player/FFighter';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;

    public mergedInput?: MergedInput;
    inputController: InputController;

    player1: Player;
    player2: Player;
    players: Player[];

    player1sprite: FFighter;
    shapes: any;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        const { width, height } = this.scale;

        this.shapes = this.cache.json.get('female_brawler_shapes');

        this.anims.create(
            {
                key: 'level1',
                frames: [
                    { key: 'level1_001' },
                    { key: 'level1_002' },
                    { key: 'level1_003' },
                    { key: 'level1_004' },
                    { key: 'level1_005' },
                    { key: 'level1_006' },
                    { key: 'level1_007' },
                    { key: 'level1_008' },
                ],
                frameRate: 10,
                repeat: -1
            });
        const bgSprite = this.add.sprite(0, 0, 'level1_001').setOrigin(0, 0).play('level1');
        bgSprite.setDisplaySize(width, height);

        // --- HEALTH BAR UI ---
        const barWidth = 450;
        const barHeight = 32;
        const barMargin = 40;
        const borderRadius = 12;
        const borderThickness = 4;
        const gap = 80;

        // Player 1 (kiri atas)
        const p1Border = this.add.graphics();
        p1Border.lineStyle(borderThickness, 0xffffff, 1);
        p1Border.fillStyle(0x222222, 1);
        p1Border.strokeRoundedRect(barMargin, barMargin, barWidth, barHeight, borderRadius);
        p1Border.fillRoundedRect(barMargin, barMargin, barWidth, barHeight, borderRadius);

        const p1Bar = this.add.graphics();
        p1Bar.fillStyle(0x2ecc40, 1); // hijau
        p1Bar.fillRoundedRect(barMargin + borderThickness, barMargin + borderThickness, barWidth - borderThickness*2, barHeight - borderThickness*2, borderRadius-4);

        // Player 2 (kanan atas)
        const p2Border = this.add.graphics();
        p2Border.lineStyle(borderThickness, 0xffffff, 1);
        p2Border.fillStyle(0x222222, 1);
        p2Border.strokeRoundedRect(width - barMargin - barWidth, barMargin, barWidth, barHeight, borderRadius);
        p2Border.fillRoundedRect(width - barMargin - barWidth, barMargin, barWidth, barHeight, borderRadius);

        const p2Bar = this.add.graphics();
        p2Bar.fillStyle(0x2ecc40, 1); // hijau
        p2Bar.fillRoundedRect(width - barMargin - barWidth + borderThickness, barMargin + borderThickness, barWidth - borderThickness*2, barHeight - borderThickness*2, borderRadius-4);

        // Get the input controller scene, which contains our player objects
        this.inputController = this.scene.get('InputController');

         // Get our player objects
         this.player1 = this.inputController.player1;
         this.player2 = this.inputController.player2;
 
         // Set up an array of player objects
         this.players = [this.player1, this.player2];
            console.log("Shapes is: ", this.shapes);
         this.player1sprite = new FFighter(this, width - width + 250, height - 100, 'female_brawler', 'FFighter_086',
            //{shape: this.shapes.FFighter_086},
         );
         this.player1sprite.setOrigin(0.5,0.5).setScale(0.5,0.5);

         this.player1sprite.setPosition(200 + this.player1sprite.centerOfMass.x, 100 + this.player1sprite.centerOfMass.y);
         this.player1sprite.defineAnimations();
         this.player1sprite.playIdle();
         console.log("Player 1 sprite bounds, width, and height: " + this.player1sprite.getBounds(), this.player1sprite.width, this.player1sprite.height);
    }
}
