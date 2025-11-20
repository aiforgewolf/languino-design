// Player Class
class Player {
    constructor(team, startGold, castle) {
        this.team = team;
        this.gold = startGold;
        this.castle = castle;
        this.units = [];
        this.mines = 1;
        this.resourcesPerTurn = CONFIG.RESOURCES_PER_TURN;
        this.mana = 0;

        // Unit counters for cost scaling
        this.knightCount = 0;
        this.archerCount = 0;
        this.spearmanCount = 0;
        this.cannonCount = 0;
        this.mageCount = 0;

        // Quality/strength rating
        this.quality = 50;
    }

    addResources() {
        const income = this.resourcesPerTurn + (this.mines * CONFIG.MINE_INCOME);
        this.gold += income;
    }

    getUnitCost(unitType) {
        let baseCost, count;

        switch (unitType) {
            case 'knight':
                baseCost = CONFIG.KNIGHT_BASE_COST;
                count = this.knightCount;
                break;
            case 'archer':
                baseCost = CONFIG.ARCHER_BASE_COST;
                count = this.archerCount;
                break;
            case 'spearman':
                baseCost = CONFIG.SPEARMAN_BASE_COST;
                count = this.spearmanCount;
                break;
            case 'cannon':
                baseCost = CONFIG.CANNON_BASE_COST;
                count = this.cannonCount;
                break;
            case 'mage':
                baseCost = CONFIG.MAGE_BASE_COST;
                count = this.mageCount;
                break;
            default:
                return 0;
        }

        // Cost increases by 50% for each unit
        return Math.floor(baseCost * Math.pow(1.5, count));
    }

    canAfford(cost) {
        return this.gold >= cost;
    }

    spendGold(amount) {
        if (this.canAfford(amount)) {
            this.gold -= amount;
            return true;
        }
        return false;
    }

    produceUnit(unitType) {
        const cost = this.getUnitCost(unitType);

        if (!this.spendGold(cost)) {
            return null;
        }

        // Create unit at castle position
        const spawnX = this.team === 'player' ?
            this.castle.x + CONFIG.CASTLE_WIDTH / 2 + 20 :
            this.castle.x - CONFIG.CASTLE_WIDTH / 2 - 20;

        const unit = new Unit(spawnX, CONFIG.GROUND_Y, unitType, this.team);
        this.units.push(unit);

        // Increment counter
        switch (unitType) {
            case 'knight':
                this.knightCount++;
                break;
            case 'archer':
                this.archerCount++;
                break;
            case 'spearman':
                this.spearmanCount++;
                break;
            case 'cannon':
                this.cannonCount++;
                break;
            case 'mage':
                this.mageCount++;
                break;
        }

        // Update quality rating
        this.updateQuality();

        return unit;
    }

    buildMine() {
        if (this.spendGold(CONFIG.MINE_COST)) {
            this.mines++;
            return true;
        }
        return false;
    }

    buildWall() {
        if (this.spendGold(CONFIG.WALL_COST)) {
            this.castle.buildWall();
            return true;
        }
        return false;
    }

    upgradeCastle() {
        const cost = 2000 * this.castle.level;
        if (this.spendGold(cost)) {
            this.castle.upgrade();
            return true;
        }
        return false;
    }

    updateQuality() {
        // Calculate army strength
        this.quality = this.knightCount * 10 +
            this.archerCount * 8 +
            this.spearmanCount * 6 +
            this.cannonCount * 15 +
            this.mageCount * 12;
    }

    collectMana() {
        for (const unit of this.units) {
            if (unit.type === 'mage' && unit.alive) {
                this.mana += unit.manaGeneration;
            }
        }
    }

    castSpell(spellName) {
        spellName = spellName.toLowerCase().trim();

        switch (spellName) {
            case 'zlato':
            case 'resources':
                if (this.mana >= CONFIG.SPELL_RESOURCE_BOOST.cost) {
                    this.mana -= CONFIG.SPELL_RESOURCE_BOOST.cost;
                    this.gold += CONFIG.SPELL_RESOURCE_BOOST.effect;
                    return 'Přidáno zlato!';
                }
                break;

            case 'dul':
            case 'mine':
                if (this.mana >= CONFIG.SPELL_BUILD_MINE.cost) {
                    this.mana -= CONFIG.SPELL_BUILD_MINE.cost;
                    this.mines++;
                    return 'Nový důl postaven!';
                }
                break;

            case 'utok':
            case 'damage':
                if (this.mana >= CONFIG.SPELL_DAMAGE_UNITS.cost) {
                    this.mana -= CONFIG.SPELL_DAMAGE_UNITS.cost;
                    return 'damage'; // Signal to game to damage enemy units
                }
                break;

            case 'posil':
            case 'buff':
                if (this.mana >= CONFIG.SPELL_BUFF_UNITS.cost) {
                    this.mana -= CONFIG.SPELL_BUFF_UNITS.cost;
                    return 'buff'; // Signal to game to buff player units
                }
                break;
        }

        return null;
    }

    update(projectiles) {
        // Clean up dead units
        this.units = this.units.filter(unit => {
            if (!unit.alive) {
                // Units that go off-screen are also removed
                if (unit.x < -50 || unit.x > CONFIG.CANVAS_WIDTH + 50) {
                    return false;
                }
            }
            return unit.alive;
        });

        // Collect mana from mages
        this.collectMana();
    }

    getAliveUnits() {
        return this.units.filter(unit => unit.alive);
    }
}

// AI Controller for Enemy
class AIController {
    constructor(player) {
        this.player = player;
        this.actionTimer = 0;
        this.actionInterval = 180; // frames between actions (3 seconds at 60fps)
        this.strategy = 'balanced';
    }

    update(playerUnits) {
        this.actionTimer++;

        if (this.actionTimer >= this.actionInterval) {
            this.actionTimer = 0;
            this.makeDecision(playerUnits);
        }
    }

    makeDecision(playerUnits) {
        const alivePlayerUnits = playerUnits.filter(u => u.alive).length;
        const aliveEnemyUnits = this.player.units.filter(u => u.alive).length;

        // Decide strategy based on situation
        if (alivePlayerUnits > aliveEnemyUnits + 3) {
            this.strategy = 'defensive';
        } else if (this.player.gold > 3000) {
            this.strategy = 'aggressive';
        } else {
            this.strategy = 'balanced';
        }

        // Build mines if we have enough gold
        if (this.player.gold > CONFIG.MINE_COST * 2 && this.player.mines < 5) {
            if (Math.random() < 0.3) {
                this.player.buildMine();
                return;
            }
        }

        // Build wall if castle is damaged and no wall exists
        if (!this.player.castle.hasWall &&
            this.player.castle.hp < this.player.castle.maxHp * 0.7 &&
            this.player.gold > CONFIG.WALL_COST) {
            if (Math.random() < 0.4) {
                this.player.buildWall();
                return;
            }
        }

        // Produce units based on strategy
        const unitTypes = ['knight', 'archer', 'spearman'];

        if (this.player.gold > CONFIG.CANNON_BASE_COST && Math.random() < 0.1) {
            unitTypes.push('cannon');
        }

        if (this.player.gold > CONFIG.MAGE_BASE_COST && this.player.mageCount < 2 && Math.random() < 0.15) {
            unitTypes.push('mage');
        }

        // Choose random unit type
        const chosenType = unitTypes[Math.floor(Math.random() * unitTypes.length)];
        const cost = this.player.getUnitCost(chosenType);

        if (this.player.gold >= cost) {
            this.player.produceUnit(chosenType);
        }

        // Cast spells if we have mana
        if (this.player.mana > 100) {
            if (Math.random() < 0.3) {
                const spells = ['damage', 'buff'];
                const spell = spells[Math.floor(Math.random() * spells.length)];
                this.player.castSpell(spell);
            }
        }
    }
}
