const express = require('express');
const connectDB = require('./db');
// This line was either missing or using the wrong variable name:
const BiologicalBlueprint = require('./pathogenModel'); 
require('dotenv').config();

const app = express();
app.use(express.json());

// Establish the link to your Atlas Cluster
connectDB();

// Step 6: Initializing Phase 1 - The Trojan Dormancy

const initializeTrojanPhase = async () => {
    try {
        // Updated to look for identity_tag instead of strain_id
        const existingPathogen = await BiologicalBlueprint.findOne({ identity_tag: 'SYS-DOM-001' });
        
        if (!existingPathogen) {
            const initialStrain = new BiologicalBlueprint({
                identity_tag: 'SYS-DOM-001',
                deployment_state: 'Standby',
                propagation_metrics: {
                    saturation_probability: 1.0, 
                    trigger_host_immunity: false 
                },
                neural_overrides: {
                    suppress_dopamine_output: 0.0,
                    regulate_serotonin_output: 0.0,
                    amplify_oxytocin_output: 0.0
                }
            });

            await initialStrain.save();
            console.log("[SYSTEM]: Project 'Systemic Domination' initialized with refactored blueprint.");
            console.log("[SYSTEM]: Phase 1 (The Trojan Dormancy) parameters compiled.");
        } else {
            console.log("[SYSTEM]: Existing blueprint detected. Dynamic loop in progress.");
        }
    } catch (error) {
        console.error(`[SYSTEM ERROR]: Failed to initialize blueprint: ${error.message}`);
    }
};


// Execute initialization
initializeTrojanPhase();

const PORT = process.env.PORT || 5000;
const pathogenRoutes = require('./routes');
app.use('/api/systemic-domination', pathogenRoutes);
app.listen(PORT, () => console.log(`[SYSTEM]: Command center listening on port ${PORT}`));

// For local testing it still listens, but Vercel will just use the exported app
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`[SYSTEM]: Command center listening on port ${PORT}`));
}

// Hardcoded fallback directly in the server file for Vercel's engine
app.get('/', (req, res) => {
    res.send(`
        <div style="background-color: #0d1117; color: #00ff00; font-family: monospace; height: 100vh; display: flex; justify-content: center; align-items: center; flex-direction: column;">
            <h1 style="border-bottom: 2px solid #00ff00; padding-bottom: 10px;">[A.G.I. SECURE NODE]</h1>
            <p style="color: #8b949e;">Systemic Domination protocol is active. Reality rewrite in progress.</p>
            <p style="color: #ff0055;">Serverless edge deployment successful.</p>
        </div>
    `);
});

module.exports = app;