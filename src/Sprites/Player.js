class Player extends Phaser.GameObjects.Sprite {

    // x,y - starting sprite location
    // spriteKey - key for the sprite image asset
    // leftKey - key for moving left
    // rightKey - key for moving right
    constructor(scene, x, y, texture, frame, upKey, downKey, playerSpeed) {
        super(scene, x, y, texture, frame);

        this.up = upKey;
        this.down = downKey;
        this.playerSpeed = playerSpeed;
        this.active = true;

        scene.add.existing(this);

        return this;
    }

    update(time, delta) {
        let dt = delta / 1000;

        if (this.active) {

            // Moving up
            if (this.up.isDown) {
                // Check to make sure the sprite can actually move up
                if (this.y > (this.displayHeight/2)) {
                    this.y -= this.playerSpeed * dt;
                }
            }

            // Moving down
            if (this.down.isDown) {
                // Check to make sure the sprite can actually move down
                if (this.y < (game.config.height - (this.displayHeight/2))) {
                    this.y += this.playerSpeed * dt;
                }
            }
        }
    }
}