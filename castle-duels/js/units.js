// Unit Base Class
class Unit {
    constructor(x, y, type, team) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.team = team; // 'player' or 'enemy'

        const stats = CONFIG[type.toUpperCase()];
        this.maxHp = stats.hp;
        this.hp = stats.hp;
        this.damage = stats.damage;
        this.speed = stats.speed;
        this.range = stats.range;
        this.width = stats.width;
        this.height = stats.height;
        this.color = stats.color;

        this.target = null;
        this.attackCooldown = 0;
        this.attackSpeed = 60; // frames between attacks
        this.alive = true;

        // Mage specific
        if (type === 'mage') {
            this.manaGeneration = stats.manaGeneration;
        }
    }

    update(enemies, enemyCastle) {
        if (!this.alive) return;

        // Find closest enemy
        this.findTarget(enemies, enemyCastle);

        // Move or attack
        if (this.target) {
            const distance = this.getDistance(this.target);

            if (distance > this.range) {
                // Move towards target
                this.move();
            } else {
                // Attack
                this.attack();
            }
        } else {
            // Move forward
            this.move();
        }

        // Update cooldown
        if (this.attackCooldown > 0) {
            this.attackCooldown--;
        }
    }

    findTarget(enemies, enemyCastle) {
        let closest = null;
        let closestDist = Infinity;

        // Check enemy units
        for (const enemy of enemies) {
            if (!enemy.alive) continue;

            const dist = this.getDistance(enemy);
            if (dist < closestDist) {
                closestDist = dist;
                closest = enemy;
            }
        }

        // Check enemy castle
        if (enemyCastle) {
            const castleDist = Math.abs(this.x - enemyCastle.x);
            if (castleDist < closestDist) {
                closest = enemyCastle;
            }
        }

        this.target = closest;
    }

    getDistance(target) {
        const dx = this.x - target.x;
        const dy = this.y - (target.y || CONFIG.GROUND_Y);
        return Math.sqrt(dx * dx + dy * dy);
    }

    move() {
        if (this.team === 'player') {
            this.x += this.speed;
        } else {
            this.x -= this.speed;
        }
    }

    attack() {
        if (this.attackCooldown <= 0 && this.target) {
            this.target.takeDamage(this.damage);
            this.attackCooldown = this.attackSpeed;

            // Create projectile for ranged units
            if (this.type === 'archer' || this.type === 'cannon' || this.type === 'mage') {
                return {
                    x: this.x,
                    y: this.y,
                    targetX: this.target.x,
                    targetY: this.target.y || CONFIG.GROUND_Y,
                    damage: this.damage,
                    team: this.team
                };
            }
        }
        return null;
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.hp = 0;
            this.alive = false;
        }
    }

    draw(ctx) {
        if (!this.alive) return;

        // Draw unit body
        ctx.fillStyle = this.color;
        ctx.fillRect(
            this.x - this.width / 2,
            CONFIG.GROUND_Y - this.height,
            this.width,
            this.height
        );

        // Draw team indicator
        ctx.fillStyle = this.team === 'player' ? CONFIG.PLAYER_COLOR : CONFIG.ENEMY_COLOR;
        ctx.fillRect(
            this.x - this.width / 2,
            CONFIG.GROUND_Y - this.height - 5,
            this.width,
            3
        );

        // Draw health bar
        const hpPercent = this.hp / this.maxHp;
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(
            this.x - this.width / 2,
            CONFIG.GROUND_Y - this.height - 12,
            this.width * hpPercent,
            5
        );

        // Draw HP bar outline
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(
            this.x - this.width / 2,
            CONFIG.GROUND_Y - this.height - 12,
            this.width,
            5
        );
    }
}

// Projectile class for ranged attacks
class Projectile {
    constructor(x, y, targetX, targetY, damage, team) {
        this.x = x;
        this.y = y;
        this.startX = x;
        this.startY = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.damage = damage;
        this.team = team;
        this.speed = 8;
        this.alive = true;

        // Calculate direction
        const dx = targetX - x;
        const dy = targetY - y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        this.vx = (dx / dist) * this.speed;
        this.vy = (dy / dist) * this.speed;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Check if reached target area
        const dist = Math.sqrt(
            (this.x - this.targetX) ** 2 +
            (this.y - this.targetY) ** 2
        );

        if (dist < 10) {
            this.alive = false;
        }

        // Remove if off screen
        if (this.x < 0 || this.x > CONFIG.CANVAS_WIDTH ||
            this.y < 0 || this.y > CONFIG.CANVAS_HEIGHT) {
            this.alive = false;
        }
    }

    draw(ctx) {
        ctx.fillStyle = this.team === 'player' ? '#FFD700' : '#FF4500';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}
