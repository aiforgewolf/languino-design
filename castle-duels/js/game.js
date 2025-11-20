// Main Game Class
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        // Set canvas size
        this.canvas.width = CONFIG.CANVAS_WIDTH;
        this.canvas.height = CONFIG.CANVAS_HEIGHT;

        // Initialize game state
        this.paused = false;
        this.gameOver = false;

        // Create castles
        this.playerCastle = new Castle(
            CONFIG.PLAYER_CASTLE_X,
            'player',
            CONFIG.CASTLE_HP
        );

        this.enemyCastle = new Castle(
            CONFIG.ENEMY_CASTLE_X,
            'enemy',
            CONFIG.ENEMY_CASTLE_HP
        );

        // Create players
        this.player = new Player('player', CONFIG.INITIAL_GOLD, this.playerCastle);
        this.enemy = new Player('enemy', CONFIG.INITIAL_ENEMY_GOLD, this.enemyCastle);

        // AI controller
        this.ai = new AIController(this.enemy);

        // Projectiles
        this.projectiles = [];

        // Resource generation timer
        this.resourceTimer = 0;
        this.resourceInterval = CONFIG.TURN_INTERVAL / (1000 / 60); // Convert to frames

        // Initialize UI
        this.ui = new UIController(this);
        this.ui.update();

        // Start game loop
        this.lastTime = performance.now();
        this.gameLoop();
    }

    gameLoop() {
        if (!this.gameOver) {
            requestAnimationFrame(() => this.gameLoop());
        }

        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        if (!this.paused) {
            this.update();
            this.draw();
        }
    }

    update() {
        // Update resource timer
        this.resourceTimer++;
        if (this.resourceTimer >= this.resourceInterval) {
            this.resourceTimer = 0;
            this.player.addResources();
            this.enemy.addResources();
            this.ui.update();
        }

        // Update AI
        this.ai.update(this.player.units);

        // Update player units
        for (const unit of this.player.units) {
            if (unit.alive) {
                unit.update(this.enemy.units, this.enemyCastle);

                // Check if unit attacks
                const projectile = unit.attack();
                if (projectile) {
                    this.projectiles.push(new Projectile(
                        projectile.x,
                        projectile.y,
                        projectile.targetX,
                        projectile.targetY,
                        projectile.damage,
                        projectile.team
                    ));
                }
            }
        }

        // Update enemy units
        for (const unit of this.enemy.units) {
            if (unit.alive) {
                unit.update(this.player.units, this.playerCastle);

                // Check if unit attacks
                const projectile = unit.attack();
                if (projectile) {
                    this.projectiles.push(new Projectile(
                        projectile.x,
                        projectile.y,
                        projectile.targetX,
                        projectile.targetY,
                        projectile.damage,
                        projectile.team
                    ));
                }
            }
        }

        // Update projectiles
        for (const projectile of this.projectiles) {
            projectile.update();
        }

        // Remove dead projectiles
        this.projectiles = this.projectiles.filter(p => p.alive);

        // Update players
        this.player.update(this.projectiles);
        this.enemy.update(this.projectiles);

        // Check win/loss conditions
        if (!this.playerCastle.alive) {
            this.gameOver = true;
            this.ui.showGameOver(false);
        } else if (!this.enemyCastle.alive) {
            this.gameOver = true;
            this.ui.showGameOver(true);
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw sky
        const gradient = this.ctx.createLinearGradient(0, 0, 0, CONFIG.GROUND_Y);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#B0E0E6');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, CONFIG.GROUND_Y);

        // Draw clouds
        this.drawClouds();

        // Draw ground
        this.ctx.fillStyle = CONFIG.GROUND_COLOR;
        this.ctx.fillRect(0, CONFIG.GROUND_Y, this.canvas.width, this.canvas.height - CONFIG.GROUND_Y);

        // Draw grass texture
        this.ctx.fillStyle = '#7CB342';
        for (let i = 0; i < 50; i++) {
            const x = (i * 30) % this.canvas.width;
            const y = CONFIG.GROUND_Y + 5 + (i % 3) * 3;
            this.ctx.fillRect(x, y, 2, 8);
        }

        // Draw castles
        this.playerCastle.draw(this.ctx);
        this.enemyCastle.draw(this.ctx);

        // Draw units
        for (const unit of this.player.units) {
            unit.draw(this.ctx);
        }

        for (const unit of this.enemy.units) {
            unit.draw(this.ctx);
        }

        // Draw projectiles
        for (const projectile of this.projectiles) {
            projectile.draw(this.ctx);
        }
    }

    drawClouds() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';

        const clouds = [
            { x: 200, y: 100, size: 1 },
            { x: 500, y: 150, size: 0.8 },
            { x: 800, y: 80, size: 1.2 },
            { x: 1100, y: 120, size: 0.9 },
            { x: 1300, y: 180, size: 1.1 }
        ];

        for (const cloud of clouds) {
            this.drawCloud(cloud.x, cloud.y, cloud.size);
        }
    }

    drawCloud(x, y, scale) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, 30 * scale, 0, Math.PI * 2);
        this.ctx.arc(x + 25 * scale, y - 10 * scale, 35 * scale, 0, Math.PI * 2);
        this.ctx.arc(x + 50 * scale, y, 30 * scale, 0, Math.PI * 2);
        this.ctx.fill();
    }

    damageEnemyUnits() {
        for (const unit of this.enemy.units) {
            if (unit.alive) {
                unit.takeDamage(CONFIG.SPELL_DAMAGE_UNITS.effect);
            }
        }
    }

    buffPlayerUnits() {
        for (const unit of this.player.units) {
            if (unit.alive) {
                unit.damage *= CONFIG.SPELL_BUFF_UNITS.effect;
            }
        }
    }

    togglePause() {
        this.paused = !this.paused;
    }
}
