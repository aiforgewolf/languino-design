// UI Controller
class UIController {
    constructor(game) {
        this.game = game;
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Unit production buttons
        document.getElementById('btn-knight').addEventListener('click', () => {
            this.handleUnitPurchase('knight');
        });

        document.getElementById('btn-archer').addEventListener('click', () => {
            this.handleUnitPurchase('archer');
        });

        document.getElementById('btn-spearman').addEventListener('click', () => {
            this.handleUnitPurchase('spearman');
        });

        // Castle upgrade buttons
        document.getElementById('btn-upgrade-castle').addEventListener('click', () => {
            this.handleCastleUpgrade();
        });

        document.getElementById('btn-build-wall').addEventListener('click', () => {
            this.handleBuildWall();
        });

        // Spell input
        const spellInput = document.getElementById('spell-input');
        spellInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSpellCast(spellInput.value);
                spellInput.value = '';
            }
        });
    }

    handleUnitPurchase(unitType) {
        const unit = this.game.player.produceUnit(unitType);

        if (unit) {
            this.showMessage(`${unitType.charAt(0).toUpperCase() + unitType.slice(1)} vytvořen!`);
        } else {
            this.showMessage('Nedostatek surovin!', true);
        }

        this.update();
    }

    handleCastleUpgrade() {
        const cost = 2000 * this.game.player.castle.level;

        if (this.game.player.gold >= cost) {
            if (this.game.player.upgradeCastle()) {
                this.showMessage('Hrad vylepšen!');
            }
        } else {
            this.showMessage('Nedostatek surovin!', true);
        }

        this.update();
    }

    handleBuildWall() {
        if (this.game.player.castle.hasWall && this.game.player.castle.wallHp > 0) {
            this.showMessage('Hradba již existuje!', true);
            return;
        }

        if (this.game.player.buildWall()) {
            this.showMessage('Hradba postavena!');
        } else {
            this.showMessage('Nedostatek surovin!', true);
        }

        this.update();
    }

    handleSpellCast(spellName) {
        if (!spellName) return;

        const result = this.game.player.castSpell(spellName);

        if (result) {
            if (result === 'damage') {
                this.game.damageEnemyUnits();
                this.showMessage('Nepřátelské jednotky poškozeny!');
            } else if (result === 'buff') {
                this.game.buffPlayerUnits();
                this.showMessage('Vaše jednotky posíleny!');
            } else {
                this.showMessage(result);
            }
        } else {
            this.showMessage('Nedostatek many nebo neznámé kouzlo!', true);
        }

        this.update();
    }

    update() {
        const player = this.game.player;
        const enemy = this.game.enemy;

        // Update player stats
        document.getElementById('player-castle-hp').textContent = Math.floor(player.castle.hp);
        document.getElementById('player-resources').textContent = Math.floor(player.gold);
        document.getElementById('player-mines').textContent = player.mines;
        document.getElementById('player-knights').textContent = player.knightCount;
        document.getElementById('player-quality').textContent = player.quality;
        document.getElementById('player-mana').textContent = Math.floor(player.mana);

        // Update enemy stats
        document.getElementById('enemy-castle-hp').textContent = Math.floor(enemy.castle.hp);
        document.getElementById('enemy-resources').textContent = Math.floor(enemy.gold);
        document.getElementById('enemy-strength').textContent = enemy.quality;
        document.getElementById('enemy-units').textContent = enemy.getAliveUnits().length;

        // Update button costs and states
        this.updateButton('btn-knight', 'Koupit nový díl', player.getUnitCost('knight'));
        this.updateButton('btn-archer', 'Koupit rytíře', player.getUnitCost('archer'));
        this.updateButton('btn-spearman', 'Vylepšit rytíře', player.getUnitCost('spearman'));

        // Update castle buttons
        const upgradeCost = 2000 * player.castle.level;
        const upgradeBtn = document.getElementById('btn-upgrade-castle');
        upgradeBtn.textContent = `Upgradovat hrad (${upgradeCost})`;
        upgradeBtn.disabled = !player.canAfford(upgradeCost);

        const wallBtn = document.getElementById('btn-build-wall');
        wallBtn.textContent = `Postavit hradbu (${CONFIG.WALL_COST})`;
        wallBtn.disabled = !player.canAfford(CONFIG.WALL_COST) ||
            (player.castle.hasWall && player.castle.wallHp > 0);
    }

    updateButton(buttonId, label, cost) {
        const button = document.getElementById(buttonId);
        const canAfford = this.game.player.canAfford(cost);

        button.querySelector('span:first-child').textContent = label;
        button.querySelector('.cost').textContent = cost;
        button.disabled = !canAfford;
    }

    showMessage(message, isError = false) {
        const panel = document.getElementById('message-panel');
        panel.textContent = message;
        panel.style.background = isError ? 'rgba(139, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.8)';
        panel.classList.remove('show');

        // Trigger reflow
        void panel.offsetWidth;

        panel.classList.add('show');

        setTimeout(() => {
            panel.classList.remove('show');
        }, 3000);
    }

    showGameOver(playerWon) {
        const message = playerWon ? 'VÍTĚZSTVÍ! Nepřítel poražen!' : 'PROHRA! Váš hrad byl zničen!';
        this.showMessage(message);

        setTimeout(() => {
            if (confirm(message + '\n\nChcete hrát znovu?')) {
                location.reload();
            }
        }, 2000);
    }
}
