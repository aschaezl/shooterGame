class EnemyBullet extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame) {        
        super(scene, x, -20, texture, frame);
        this.visible = false;
        this.active = false;
        //this.cooldown = 100;
        //this.cooldownCounter = 0;
        return this;
    }

    update(time, delta) {
        let dt = delta / 1000;
        if (this.active) {
            this.x -= this.speed * dt;
            if (this.x < 0) {
                /*console.log("Width: " + this.displayWidth);
                console.log("bullet inactive");
                console.log("this.x: " + this.x);*/
                this.makeInactive();
            }
        }
    }

    makeActive() {
        this.visible = true;
        this.active = true;
    }

    makeInactive() {
        this.visible = false;
        this.active = false;
    }

}