class Enemy extends Phaser.GameObjects.Sprite {

    // x,y - starting sprite location
    // spriteKey - key for the sprite image asset
    // leftKey - key for moving left
    // rightKey - key for moving right
    constructor(scene, x, y, texture, frame, enemySpeed) {
        super(scene, x, y, texture, frame);

        this.enemySpeed = enemySpeed;
        this.moveUp = false;
        this.cooldown = Math.floor(Math.random() * (100 - 60) + 60);
        this.cooldownCounter = Math.floor(Math.random() * 100);
        this.active = true;

        scene.add.existing(this);

        return this;
    }

    update(time, delta) {
        let dt = delta / 1000;

        if (this.active) {
            this.cooldownCounter -= delta/20;
            // Moving up
            if (this.y <= 30) {
                this.moveUp = true;
            } else if (this.y >= game.config.height - 30) {
                this.moveUp = false;
            }

            if (this.moveUp) {
                this.y += this.enemySpeed * dt;
            } else {
                this.y -= this.enemySpeed * dt;
            }
        }   

        //this.y -= this.enemySpeed * dt;

        // Moving down
        /*if (this.down.isDown) {
            // Check to make sure the sprite can actually move down
            if (this.y < (game.config.height - (this.displayHeight/2))) {
                this.y += this.playerSpeed * dt;
            }
        }*/
    }

}