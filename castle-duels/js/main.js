// Main entry point
let game;

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');

    // Initialize game
    game = new Game(canvas);

    // Add keyboard controls
    document.addEventListener('keydown', (e) => {
        // Pause with ESC or P
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
            game.togglePause();
        }

        // Quick unit production
        if (e.key === '1') {
            game.player.produceUnit('knight');
            game.ui.update();
        } else if (e.key === '2') {
            game.player.produceUnit('archer');
            game.ui.update();
        } else if (e.key === '3') {
            game.player.produceUnit('spearman');
            game.ui.update();
        }
    });

    // Show initial message
    game.ui.showMessage('Hra začíná! Zničte nepřátelský hrad!');

    console.log('Castle Duels loaded successfully!');
    console.log('Controls:');
    console.log('- Click buttons to produce units');
    console.log('- Press 1, 2, 3 for quick unit production');
    console.log('- Press ESC or P to pause');
    console.log('- Type spells in the spell input and press Enter');
});

// Prevent context menu on canvas
document.getElementById('gameCanvas').addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Handle window resize
window.addEventListener('resize', () => {
    if (game) {
        // Maintain aspect ratio
        const container = document.getElementById('game-container');
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;

        const scaleX = containerWidth / CONFIG.CANVAS_WIDTH;
        const scaleY = containerHeight / CONFIG.CANVAS_HEIGHT;
        const scale = Math.min(scaleX, scaleY);

        game.canvas.style.transform = `scale(${scale})`;
        game.canvas.style.transformOrigin = 'top left';
    }
});
