class End extends Phaser.Scene {
    constructor() {
        super("end");

        
    }

    preload() {
        this.load.setPath("./assets/");

        this.load.image("deadGhost", "ghost_dead.png");
    }

    create() {
        my.sprite.dead = this.add.sprite(game.config.width/2, 240, "deadGhost");
        my.sprite.dead.angle = 90;
        this.add.text(game.config.width/2 - 75, game.config.height/2 + 120, "Press r to restart", {
            fontFamily: 'Times, serif',
            fontSize: 24,
            wordWrap: {
                width: 1000
            }
        });

        this.add.text(game.config.width/2 - 240, game.config.height/2 - 50, "Unfortunate...", {
            fontFamily: 'Times, serif',
            fontSize: 90,
            wordWrap: {
                width: 1000
            }
        });

        this.restart = this.input.keyboard.addKey("R");
    }

    update(time, delta) {
        if (this.restart.isDown) {
            this.scene.start("movement");
        }
    }

}