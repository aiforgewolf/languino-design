# Castle Duels - 2D Strategy Game

A real-time strategy game inspired by Anakin's Castle Duels. Two castles face each other in battle, and players must produce units, manage resources, and destroy the enemy castle while defending their own.

## Game Features

### Core Mechanics
- **Two Castles**: Player castle (left) vs Enemy castle (right)
- **Resource Management**: Gold accumulates over time, mines increase income
- **Unit Production**: Knights, Archers, Spearmen, and special units
- **Progressive Difficulty**: Unit costs increase with each production

### Unit Types
1. **Knights (Rytíři)**: Melee fighters, balanced stats
2. **Archers (Lučištníci)**: Ranged attackers, effective behind walls
3. **Spearmen (Kopijníci)**: Anti-cavalry, defensive units
4. **Cannons (Děla)**: Heavy siege weapons
5. **Mages (Mágové)**: Magic users with special abilities

### Buildings & Upgrades
- **Mines (Důly)**: Increase resource generation
- **Walls (Hradby)**: Protect your castle and units
- **Towers**: Defense structures

### Magic System
- **Mana Collection**: Mages generate magical energy
- **Spells**:
  - Resource boost
  - Build new mine
  - Damage enemy units
  - Buff friendly units

## How to Play

1. Open `index.html` in a web browser
2. Use buttons to purchase units and buildings
3. Manage your resources wisely - unit costs increase!
4. Destroy the enemy castle before they destroy yours

## Controls

- Click buttons to purchase units/buildings
- Type spell names in the spell input (when mages are available)
- Units move and fight automatically

## Technical Details

- Built with HTML5 Canvas and vanilla JavaScript
- No external dependencies required
- Responsive design with Czech language UI

## Game Balance

- Initial gold: 10,000
- Starting resources per turn: 100
- Mine cost: 1,000 (adds +50 resources/turn)
- Knight base cost: 1,000 (increases by 50% per unit)
- Archer base cost: 500 (increases by 50% per unit)
- Spearman base cost: 300 (increases by 50% per unit)
