// Castle Class
class Castle {
    constructor(x, team, hp) {
        this.x = x;
        this.y = CONFIG.GROUND_Y;
        this.team = team;
        this.maxHp = hp;
        this.hp = hp;
        this.width = CONFIG.CASTLE_WIDTH;
        this.height = CONFIG.CASTLE_HEIGHT;
        this.alive = true;

        // Upgrades
        this.hasWall = false;
        this.wallHp = 0;
        this.maxWallHp = CONFIG.WALL_DEFENSE;
        this.level = 1;
    }

    takeDamage(amount) {
        if (this.hasWall && this.wallHp > 0) {
            this.wallHp -= amount;
            if (this.wallHp < 0) {
                const overflow = -this.wallHp;
                this.wallHp = 0;
                this.hasWall = false;
                this.hp -= overflow;
            }
        } else {
            this.hp -= amount;
        }

        if (this.hp <= 0) {
            this.hp = 0;
            this.alive = false;
        }
    }

    buildWall() {
        this.hasWall = true;
        this.wallHp = this.maxWallHp;
    }

    upgrade() {
        this.level++;
        this.maxHp += 2000;
        this.hp = this.maxHp;
    }

    draw(ctx) {
        const baseX = this.x - this.width / 2;
        const baseY = this.y - this.height;

        // Draw castle base
        ctx.fillStyle = this.team === 'player' ? '#8B7355' : '#654321';
        ctx.fillRect(baseX, baseY, this.width, this.height);

        // Draw castle towers
        const towerWidth = 30;
        const towerHeight = 40;

        // Left tower
        ctx.fillStyle = this.team === 'player' ? '#A0826D' : '#7D5A3F';
        ctx.fillRect(baseX - 10, baseY - towerHeight, towerWidth, towerHeight + 20);

        // Right tower
        ctx.fillRect(baseX + this.width - 20, baseY - towerHeight, towerWidth, towerHeight + 20);

        // Draw battlements
        for (let i = 0; i < 5; i++) {
            ctx.fillRect(
                baseX + (i * 25) - 5,
                baseY - towerHeight - 10,
                15,
                10
            );
        }

        // Draw wall if exists
        if (this.hasWall && this.wallHp > 0) {
            ctx.fillStyle = 'rgba(128, 128, 128, 0.7)';
            const wallX = this.team === 'player' ? baseX + this.width : baseX - 20;
            ctx.fillRect(wallX, baseY + 20, 20, this.height - 20);

            // Wall HP bar
            const wallHpPercent = this.wallHp / this.maxWallHp;
            ctx.fillStyle = '#4169E1';
            ctx.fillRect(wallX, baseY + 10, 20 * wallHpPercent, 8);
        }

        // Draw HP bar
        const hpPercent = this.hp / this.maxHp;
        const barWidth = this.width;
        const barHeight = 15;

        // HP bar background
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(baseX, baseY - 25, barWidth, barHeight);

        // HP bar foreground
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(baseX, baseY - 25, barWidth * hpPercent, barHeight);

        // HP bar border
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(baseX, baseY - 25, barWidth, barHeight);

        // Draw HP text
        ctx.fillStyle = '#000';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(
            `${Math.floor(this.hp)}/${this.maxHp}`,
            this.x,
            baseY - 28
        );

        // Draw level indicator
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(`★${this.level}`, this.x, baseY - 45);
    }
}
