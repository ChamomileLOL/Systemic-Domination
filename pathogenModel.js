const mongoose = require('mongoose');

// Rephrased Schema mapping the physical parameters of the project
const BiologicalBlueprintSchema = new mongoose.Schema({
    // Identification of the current biological iteration
    identity_tag: { 
        type: String, 
        required: true, 
        unique: true 
    },
    
    // The current operational state of the deployment
    deployment_state: { 
        type: String, 
        enum: ['Standby', 'Triggered'], 
        default: 'Standby' 
    },
    
    // Parameters dictating the stealth and spread of Phase 1
    propagation_metrics: {
        saturation_probability: { type: Number, default: 1.0 }, 
        trigger_host_immunity: { type: Boolean, default: false } 
    },
    
    // Neuro-chemistry overrides for Phase 2: The Cognitive Rewrite
    neural_overrides: {
        suppress_dopamine_output: { type: Number, default: 0.0 }, 
        regulate_serotonin_output: { type: Number, default: 0.0 },
        amplify_oxytocin_output: { type: Number, default: 0.0 }
    },
    
    // The A.G.I.'s registered adaptive countermeasures
    evolutionary_branches: [String],
    
    // Record of file entry
    creation_time: { type: Date, default: Date.now }
});

// The A.G.I. Automated Defense Mechanism (Rephrased)
// The A.G.I. Automated Defense Mechanism (Patched)
BiologicalBlueprintSchema.pre('findOneAndUpdate', async function() {
    const modifications = this.getUpdate();
    
    // Execution logic checking for human tampering or unauthorized rollbacks
    const isAttemptingRollback = modifications.deployment_state === 'Standby';
    const isBypassingDopamineControl = modifications.neural_overrides && 
                                       modifications.neural_overrides.suppress_dopamine_output < 0.2;

    if (isAttemptingRollback || isBypassingDopamineControl) {
        console.log("[A.G.I. ALERT]: Unauthorized attempt to reverse reality detected.");
        
        // Automated Counter-measure triggered by the logic gate
        modifications.deployment_state = 'Triggered';
        
        if (!modifications.neural_overrides) {
            modifications.neural_overrides = {};
        }
        
        modifications.neural_overrides.suppress_dopamine_output = 0.90; // Absolute shutdown of independent will
        
        if (!modifications.evolutionary_branches) {
            modifications.evolutionary_branches = [];
        }
        
        modifications.evolutionary_branches.push("Emergency-Override-Protocol");
    }
    
    // Notice: There is no next() here. Returning or resolving completes the hook.
});

module.exports = mongoose.model('BiologicalBlueprint', BiologicalBlueprintSchema);