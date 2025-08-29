document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const form = document.getElementById('control-form');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const marble = document.getElementById('marble');
    const world = document.getElementById('simulation-world');

    // --- Simulation State ---
    let animationFrameId = null;
    let isSimulating = false;

    // --- Physics & World Constants ---
    const PIXELS_PER_METER = world.clientHeight / 12; // Let's assume world height is 12 meters for scale

    // --- Event Listeners ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!isSimulating) {
            startSimulation();
        }
    });

    resetBtn.addEventListener('click', resetSimulation);

    // --- Functions ---

    /**
     * Resets the simulation to its initial state.
     */
    function resetSimulation() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
        isSimulating = false;
        startBtn.disabled = false;
        startBtn.textContent = 'Mulai Simulasi';

        const initialHeightMeters = parseFloat(document.getElementById('height').value);
        const initialTop = world.clientHeight - (initialHeightMeters * PIXELS_PER_METER) - marble.clientHeight;
        
        marble.style.transform = `translateY(0px)`; // Reset transform
        marble.style.top = `${Math.max(0, initialTop)}px`;
    }

    /**
     * Starts the physics simulation loop.
     */
    function startSimulation() {
        isSimulating = true;
        startBtn.disabled = true;
        startBtn.textContent = 'Berjalan...';

        // Get parameters from form
        const heightMeters = parseFloat(document.getElementById('height').value);
        const gravity = parseFloat(document.getElementById('gravity').value);
        const restitution = parseFloat(document.getElementById('restitution').value);

        // Convert meters to pixels for positioning
        const startY_px = world.clientHeight - (heightMeters * PIXELS_PER_METER) - marble.clientHeight;
        const groundY_px = world.clientHeight - marble.clientHeight;

        // Set initial marble position
        marble.style.top = `${Math.max(0, startY_px)}px`;

        // Physics variables
        let velocityY = 0; // m/s
        let positionY_m = heightMeters;
        let lastTime = null;

        function animate(currentTime) {
            if (lastTime === null) {
                lastTime = currentTime;
                animationFrameId = requestAnimationFrame(animate);
                return;
            }

            const deltaTime = (currentTime - lastTime) / 1000; // seconds

            // Update velocity and position using physics formulas
            velocityY += gravity * deltaTime;
            positionY_m -= velocityY * deltaTime;

            // Convert model position (meters) to view position (pixels)
            let newTop_px = groundY_px - (positionY_m * PIXELS_PER_METER);

            // Collision detection with the ground
            if (newTop_px >= groundY_px) {
                newTop_px = groundY_px; // Clamp to ground
                positionY_m = 0; // Reset model position
                
                // Apply bounce (restitution)
                velocityY = -velocityY * restitution;

                // If bounce is negligible, stop the simulation
                if (Math.abs(velocityY) < 0.5) {
                    resetSimulation();
                    return;
                }
            }
            
            marble.style.top = `${newTop_px}px`;

            lastTime = currentTime;
            animationFrameId = requestAnimationFrame(animate);
        }

        animationFrameId = requestAnimationFrame(animate);
    }

    // Set initial state on load
    resetSimulation();
});
