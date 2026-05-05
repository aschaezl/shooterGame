class Movement extends Phaser.Scene {
    constructor() {
        super("movement");

        this.my = {sprite: {}, text: {}};

        this.playerSpeed = 250;
        this.bulletSpeed = 500;
        this.enemySpeed = 200;
        this.enemBulletSpeed = 500;
        this.enemActive = true;
        this.score = 0;
        this.lives = 3;
        //this.shootSpeed = 100;

        this.bulletCooldown = 1;
        this.bulletCooldownCounter = 0;
        this.enemCool = 100;
        this.enemCoolCount = 0;

        this.enemyList = [];

        /*this.charX = 40;
        this.charY = 400;

        this.aKey = null;
        this.dKey = null;
        this.wKey = null;
        this.sKey = null;
        this.spaceKey = null;

        this.projList = [];*/
    }

    preload() {
        this.load.setPath("./assets/");

        this.load.image("normGhost", "ghost_normal.png");
        this.load.image("fireGhost", "ghost.png");
        this.load.image("hitGhost", "ghost_dead.png");
        this.load.image("flashHitGhost", "ghost_hit.png");
        this.load.image("proj", "slimeBlock_hit.png");
        this.load.image("enemProj", "laserGreen3.png");
        this.load.image("gFish", "fishGreen.png");

        this.load.bitmapFont("rocketSquare", "KennyRocketSquare_0.png", "KennyRocketSquare.fnt");

        //audio
        this.load.audio("enemyHit", "pluck_001.ogg");
        this.load.audio("playerHit", "error_001.ogg");
        this.load.audio("lose", "error_003.ogg");
        this.load.audio("start", "maximize_006.ogg");
        this.load.audio("win", "maximize_005.ogg");
        this.load.audio("playerFire", "bong_001.ogg");
        this.load.audio("enemyFire", "drop_001.ogg");
    }

    create() {
        let my = this.my;

        //Set score and lives for every playthrough
        this.score = 0;
        this.lives = 3;

        //Keys
        this.up = this.input.keyboard.addKey("W");
        this.down = this.input.keyboard.addKey("S");
        this.shoot = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        
        //Create Sprites
        my.sprite.normGhost = new Player(this, 40, game.config.height/2, "normGhost", null, this.up, this.down, this.playerSpeed);
        my.sprite.normGhost.flipX = true;
        my.sprite.normGhost.setScale(0.75);

        //Spawn enemies
        //# of loops = # of enemies
        for (let i = 0; i < 15; ++i) {
            my.sprite.enemFish = new Enemy(this, 5 * (Math.floor(Math.random() * (155 - 110) + 110)), (Math.floor(Math.random() * ((game.config.height - 50) - 50) + 50)), "gFish", null, this.enemySpeed * (Math.random() * (1.5 - 0.5) + 0.5));
            my.sprite.enemFish.setScale(0.8);
            this.enemyList.push(my.sprite.enemFish);
        }
        

        //Create player bullets
        my.sprite.bulletGroup = this.add.group({
            active: true,
            defaultKey: "proj",
            maxSize: 8,
            runChildUpdate: true
            }
        )

        my.sprite.bulletGroup.createMultiple({
            classType: Bullet,
            active: false,
            key: my.sprite.bulletGroup.defaultKey,
            repeat: my.sprite.bulletGroup.maxSize-1
        });


        //Create Enemy Bullets
        my.sprite.enemBulletGroup = this.add.group({
            active: true,
            defaultKey: "enemProj",
            maxSize: 50,
            runChildUpdate: true
            }
        )

        my.sprite.enemBulletGroup.createMultiple({
            classType: EnemyBullet,
            active: false,
            key: my.sprite.enemBulletGroup.defaultKey,
            repeat: my.sprite.enemBulletGroup.maxSize-1
        });


        //Set speeds of bullets
        my.sprite.bulletGroup.propertyValueSet("speed", this.bulletSpeed);
        my.sprite.enemBulletGroup.propertyValueSet("speed", this.enemBulletSpeed);

        //text
        my.text.score = this.add.bitmapText(550, 0, "rocketSquare", "Score " + this.score);
        my.text.lives = this.add.bitmapText(10, 0, "rocketSquare", "Lives " + this.lives);
        
        document.getElementById('description').innerHTML = 'W: up // S: down // Space: fire/emit'
    }

    update(time, delta) {
        let my = this.my;

        let dt = delta/1000;
        this.bulletCooldownCounter -= delta/20;

        //Go to win scene if no enemies left
        if (!this.enemyList) {
            this.scene.start("win");
        }

        //Action on space press
        if (Phaser.Input.Keyboard.JustDown(this.shoot)) {
            if (this.bulletCooldownCounter < 0) {
                let bullet = my.sprite.bulletGroup.getFirstDead();
                if (bullet != null) {
                    this.sound.play("playerFire", {
                        volume: 1   // Can adjust volume using this, goes from 0 to 1
                    });
                    this.bulletCooldownCounter = this.bulletCooldown;
                    bullet.makeActive();
                    bullet.setScale(0.25);
                    bullet.x = my.sprite.normGhost.x + 30;
                    bullet.y = my.sprite.normGhost.y;

                }
            }
        }


        //Collision between player bullets and enemies
        for (let bull of my.sprite.bulletGroup.getChildren()) {
            for (let fish of this.enemyList) {
                if (fish.active) {
                    if (this.collides(bull, fish)) {
                        console.log("enemy hit");

                        this.sound.play("enemyHit", {
                            volume: 1   // Can adjust volume using this, goes from 0 to 1
                        });
                        
                        fish.y = -50;
                        bull.x = -20;

                        fish.visible = false;
                        fish.active = false;

                        bull.makeInactive();
                        this.score += 150;
                        my.text.score.setText("Score " + this.score);
                        console.log("score: " + this.score);
                    }
                }
            }
        }

        //Check array to see if any fish are active, set this.enemActive to true if yes
        this.enemActive = false;
        for (let fish of this.enemyList) {
            if (fish.active) {
                this.enemActive = true;
            }
        }

        if (!this.enemActive) {
            this.sound.play("win", {
                volume: 1   // Can adjust volume using this, goes from 0 to 1
            });
            this.scene.start("win");
        }


        //Collision between enemy bullets and player
        for (let bull of my.sprite.enemBulletGroup.getChildren()) {
            if (this.collides(bull, my.sprite.normGhost)) {
                this.lives -= 1;
                my.text.lives.setText("lives " + this.lives);
                if (this.lives >= 1) {
                    console.log("bullet & player coll");
                    console.log("lives: " + this.lives);

                    this.sound.play("playerHit", {
                        volume: 1   // Can adjust volume using this, goes from 0 to 1
                    });

                    bull.x = 1200;
                    bull.makeInactive();
                } else if (this.lives <= 0) {
                    console.log("end lives: " + this.lives);
                    this.sound.play("lose", {
                        volume: 1   // Can adjust volume using this, goes from 0 to 1
                    });
                    this.scene.start("end");
                }
            }
        }

        //Enemy fire
        for (let fish of this.enemyList) {
            if (fish.cooldownCounter < 0) {
                let bullet = my.sprite.enemBulletGroup.getFirstDead();
                if (bullet != null) {
                    this.sound.play("enemyFire", {
                        volume: 0.5
                    });
                    fish.cooldownCounter = fish.cooldown;
                    bullet.makeActive();
                    bullet.setScale(0.25);
                    bullet.x = fish.x - 30;
                    bullet.y = fish.y;
                }
            }
        }
        
        my.sprite.normGhost.update(time,delta);

        for (let fish of this.enemyList) {
            fish.update(time,delta);
        } 
    }

    collides(a, b) {
        if (Math.abs(a.x - b.x) > (a.displayWidth/2 + b.displayWidth/2)) return false;
        if (Math.abs(a.y - b.y) > (a.displayHeight/2 + b.displayHeight/2)) return false;
        return true;
    }
}