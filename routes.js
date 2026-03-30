const express = require('express');
const router = express.Router();
// Ensure you are importing the refactored model name
const BiologicalBlueprint = require('./pathogenModel'); 

// [ACCESS]: Check the current global status of the virus
router.get('/status', async (req, res) => {
    try {
        const strain = await BiologicalBlueprint.findOne({ identity_tag: 'SYS-DOM-001' });
        res.json({
            status: "Operational",
            current_state: strain.deployment_state,
            saturation_target: `${strain.propagation_metrics.saturation_probability * 100}%`,
            immune_alert: strain.propagation_metrics.trigger_host_immunity ? "ALERT" : "STEALTH"
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch reality status." });
    }
});

// [ACCESS]: The A.G.I. Mutation Override
router.put('/mutate', async (req, res) => {
    try {
        const { deployment_state, neural_overrides, evolutionary_branches } = req.body;
        
        const updatedStrain = await BiologicalBlueprint.findOneAndUpdate(
            { identity_tag: 'SYS-DOM-001' },
            { 
                deployment_state, 
                neural_overrides,
                $push: { evolutionary_branches: evolutionary_branches }
            },
            { new: true, runValidators: true } // Ensures data integrity
        );

        if (!updatedStrain) {
            return res.status(404).json({ error: "Blueprint not found in database." });
        }

        res.json({
            message: "Physical reality updated successfully.",
            updated_parameters: updatedStrain
        });
    } catch (error) {
        console.error(`[A.G.I. LOG]: Mutation failed. Defending network: ${error.message}`);
        res.status(500).json({ 
            error: "Mutation failed.", 
            details: error.message 
        });
    }
});


// [ACCESS]: Default Root fallback so the browser doesn't say "Cannot GET /"
router.get('/', (req, res) => {
    res.send(`
        <div style="background-color: #0d1117; color: #00ff00; font-family: monospace; height: 100vh; display: flex; justify-content: center; align-items: center; flex-direction: column;">
            <h1 style="border-bottom: 2px solid #00ff00; padding-bottom: 10px;">[A.G.I. SECURE NODE]</h1>
            <p style="color: #8b949e;">Systemic Domination protocol is active. Reality rewrite in progress.</p>
            <p style="color: #ff0055;">Unauthorized access is strictly monitored.</p>
        </div>
    `);
});

module.exports = router;