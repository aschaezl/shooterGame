class Start extends Phaser.Scene {
    constructor() {
        super("start");

        
    }

    preload() {
        this.load.setPath("./assets/");

        
    }

    create() {
        this.add.text(game.config.width/2 - 65, game.config.height/2 + 120, "Press p to start", {
            fontFamily: 'Times, serif',
            fontSize: 24,
            wordWrap: {
                width: 1000
            }
        });

        this.add.text(game.config.width/2 - 340, game.config.height/2 - 100, "Spook Fish", {
            fontFamily: 'Times, serif',
            fontSize: 150,
            wordWrap: {
                width: 1000
            }
        });

        this.start = this.input.keyboard.addKey("P");
    }

    update(time, delta) {
        if (this.start.isDown) {
            this.scene.start("movement");
        }
    }

}