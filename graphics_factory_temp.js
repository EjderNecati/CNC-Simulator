// --- Graphics Factory (High Fidelity Art) ---
class GraphicsFactory {
    static drawCharacter(scene, container, color, type = 'standard', state = 'IDLE') {
        const g = scene.add.graphics();
        // Body (Capsule shape)
        g.fillStyle(color, 1);
        g.fillRoundedRect(-20, -35, 40, 70, 20);
        g.lineStyle(3, 0x000000, 1);
        g.strokeRoundedRect(-20, -35, 40, 70, 20);

        // Backpack (Oxygen Tank / Tool Bag)
        g.fillStyle(color, 1);
        g.fillRoundedRect(-35, -20, 20, 40, 5);
        g.strokeRoundedRect(-35, -20, 20, 40, 5);

        // Visor (The "Face")
        g.fillStyle(0x75E2E8, 1); // Light Blue Glass
        g.fillRoundedRect(0, -25, 30, 20, 10); // Offset to right for profile look
        g.strokeRoundedRect(0, -25, 30, 20, 10);

        // Reflection on Visor
        g.fillStyle(0xFFFFFF, 0.8);
        g.fillEllipse(15, -20, 8, 4);

        if (type === 'boss') {
            // Boss Suit Details (Tie)
            g.fillStyle(0xFF0000, 1);
            g.fillTriangle(-5, -5, 5, -5, 0, 10);
        }

        if (state === 'ERROR') {
            // Pulsing Alarm Icon above head
            g.fillStyle(0xFF0000, 1);
            g.fillTriangle(-10, -60, 10, -60, 0, -80);
            g.fillStyle(0xFFFF00, 1);
            g.fillCircle(0, -65, 5);

            // Simple tween for pulsing effect (using scene tweens if possible, or just visual indicator)
            scene.tweens.add({
                targets: container,
                alpha: 0.5,
                duration: 500,
                yoyo: true,
                repeat: -1,
                scaleX: 1.1,
                scaleY: 1.1
            });
        } else {
            // Ensure scale/alpha is reset if not error
            container.setAlpha(1);
            container.setScale(1);
            scene.tweens.killTweensOf(container);
        }

        container.add(g);
        return g;
    }

    static drawMachine(scene, container, tier = 1) {
        const g = scene.add.graphics();
        // Main Chassis
        g.fillStyle(0x444499, 1);
        g.fillRoundedRect(-50, -50, 100, 100, 5);
        g.lineStyle(4, 0x222222);
        g.strokeRoundedRect(-50, -50, 100, 100, 5);

        // Safety Door window
        g.fillStyle(0x88CCFF, 0.5);
        g.fillRect(-30, -30, 60, 60);
        g.strokeRect(-30, -30, 60, 60);

        // Control Panel
        g.fillStyle(0x222222, 1);
        g.fillRect(50, -20, 20, 40); // Side panel

        // Status Light
        g.fillStyle(tier >= 3 ? 0x00FF00 : 0xFFFF00, 1);
        g.fillCircle(60, -10, 5);

        container.add(g);
    }
}
