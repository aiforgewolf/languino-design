// Game Configuration
const CONFIG = {
    // Canvas settings
    CANVAS_WIDTH: 1400,
    CANVAS_HEIGHT: 800,

    // Game balance
    INITIAL_GOLD: 10000,
    INITIAL_ENEMY_GOLD: 5000,
    RESOURCES_PER_TURN: 100,
    TURN_INTERVAL: 1000, // ms

    // Castle settings
    CASTLE_HP: 10000,
    ENEMY_CASTLE_HP: 5000,
    CASTLE_WIDTH: 120,
    CASTLE_HEIGHT: 200,

    // Unit base costs
    KNIGHT_BASE_COST: 1000,
    ARCHER_BASE_COST: 500,
    SPEARMAN_BASE_COST: 300,
    CANNON_BASE_COST: 2000,
    MAGE_BASE_COST: 1500,

    // Unit stats
    KNIGHT: {
        hp: 100,
        damage: 15,
        speed: 1.5,
        range: 10,
        width: 30,
        height: 40,
        color: '#C0C0C0'
    },
    ARCHER: {
        hp: 60,
        damage: 12,
        speed: 1.2,
        range: 150,
        width: 25,
        height: 35,
        color: '#8B4513'
    },
    SPEARMAN: {
        hp: 80,
        damage: 10,
        speed: 1.3,
        range: 20,
        width: 28,
        height: 38,
        color: '#556B2F'
    },
    CANNON: {
        hp: 150,
        damage: 50,
        speed: 0.5,
        range: 200,
        width: 40,
        height: 30,
        color: '#2F4F4F'
    },
    MAGE: {
        hp: 50,
        damage: 8,
        speed: 1.0,
        range: 120,
        width: 25,
        height: 40,
        color: '#4B0082',
        manaGeneration: 5
    },

    // Building costs
    MINE_COST: 1000,
    WALL_COST: 1500,
    TOWER_COST: 2000,

    // Building effects
    MINE_INCOME: 50,
    WALL_DEFENSE: 500,

    // Magic system
    SPELL_RESOURCE_BOOST: { cost: 50, effect: 500 },
    SPELL_BUILD_MINE: { cost: 100, effect: 1 },
    SPELL_DAMAGE_UNITS: { cost: 80, effect: 30 },
    SPELL_BUFF_UNITS: { cost: 60, effect: 1.5 },

    // Colors
    PLAYER_COLOR: '#4169E1',
    ENEMY_COLOR: '#DC143C',
    GROUND_COLOR: '#90EE90',
    SKY_COLOR: '#87CEEB',

    // Positions
    PLAYER_CASTLE_X: 100,
    ENEMY_CASTLE_X: 1280,
    GROUND_Y: 600
};
