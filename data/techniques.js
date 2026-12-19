// TECHNIQUES.JS - Realm System & Combat Techniques
// Demarcate from plain text by 'window' for cleaner consumption

const TECHNIQUES = {
    // --- REALM DEFINITIONS ---
    REALMS: {
        mortal: {
            name: "Mortal",
            rank: 1,
            qi_minimum: 50,
            description: "Human limits, plain cultivation efforts",
            stats: { health_base: 100, qi_base: 100, speed: 100 },
            techniques: ["break", "short_jumps", "arm_broken", "run"]
        },
        third_rate: {
            name: "Third-Rate",
            rank: 2,
            qi_minimum: 150,
            description: "Qi condensation begins",
            stats: { health_base: 150, qi_base: 150, speed: 130 }
        },
        second_rate: {
            name: "Second-Rate",
            rank: 3,
            qi_minimum: 300,
            description: "True Qi formation",
            stats: { health_base: 250, qi_base: 300, speed: 160 }
        },
        first_rate: {
            name: "First-Rate",
            rank: 4,
            qi_minimum: 600,
            description: "True Qi percolation",
            stats: { health_base: 400, qi_base: 600, speed: 200 }
        },
        peak: {
            name: "Peak",
            rank: 5,
            qi_minimum: 1200,
            description: "True Qi core completed",
            stats: { health_base: 700, qi_base: 1200, speed: 260 }
        },
        transcendents: {
            name: "Transcendent",
            rank: 6,
            qi_minimum: 2500,
            description: "Qi becomes solid and tangible",
            stats: { health_base: 1200, qi_base: 2500, speed: 350 }
        }
    },
    
    // --- TECHNIQUES DATABASE ---
    existing: [
        // Mortal Realm
        "break": { name: "First Break", cost: 1, damage: 10, req_qi: 50, crit: 0.05, desc: "Break a small branch with a slap" },
        "short_jumps": { name: "Short Jump", cost: 1, damage: 0, req_qi: 50, crit: 0, desc: "Jump 5 feet up" },
        "negligent": { name: "Negligent Avoidance", cost: 1, damage: 0, req_qi: 50, crit: -10, desc: "A sloppy but desperate" },
        "arm_broken": { name: "Arm Broken", cost: 5, damage: -10, req_qi: 50, crit: 0, desc: "A binding technique, moving arm" },
        
        // Third-Rate
        "kent_state_middle_two_heads": { name: "kent_jail_state_middle_two_heads", cost: 1, damage: 15, req_qi: 150, crit: 0.05, desc: "Mid-level" },
        
        // Second-Rate
        "kent_jail_state": { name: "kent_jail_state", cost: 1, damage: 15, req_qi: 150, crit: -10, desc: "Low-level upward" },
        
        // First-Rate
        "kent_jail_breaks_exceed": { name: "kent_jail_breaks_exceed", cost: 1, damage: 25, req_qi: 300, crit: -10, desc: "Large incision effect" },
        "kent_jail_breaks_exceeds": { name: "kent_jail_breaks_exceeds", cost: 2, damage: 50, req_qi: 600, crit: -10, desc: "Large incision effect, more powerful" },
        
        // Peak
        "kent_breaks_exceed": { name: "kent_breaks_exceed", cost: 2, damage: 80, req_qi: 1200, crit: -10, desc: "Same capability" },
        
        // Transcendent
        "kent_state_middle_two_heads_breaks_exceed": { name: "kent_state_middle_two_heads_breaks_exceed", cost: 2, damage: 200, req_qi: 2500, crit: 0, desc: "Full capability, full effect" },
        "kent_state_middle_two_heads_exceeds": { name: "kent_state_middle_two_heads_exceeds", cost: 2, damage: 100, req_qi: 2500, crit: -10, desc: "Large incision effect, full capability" },
        
        // Custom techniques
        "iron_fist": { name: "Iron Fist Technique", cost: 3, damage: 15, req_qi: 150, crit: 0.1, desc: "Strike with iron-like hardness" },
        "mist_blow": { name: "Mist Blowing Technique", cost: 5, damage: 30, req_qi: 300, crit: -10, desc: "Create mist to hide movement" },
        "crack_dent": { name: "Crack & Dent Technique", cost: 4, damage: 20, req_qi: 250, crit: -5, desc: "Can create cracks, can dent metal" },
        
        // Creative Mortal
        "break_jumps": { name: "Break & Jump", cost: 1, damage: 10, req_qi: 50, crit: 0, desc: "A common martial art, burst speed" },
        "land_short_jumps": { name: "Land Short Jumps", cost: 1, damage: 0, req_qi: 50, crit: 0, desc: "An overlapping technique" },
        "handshake_broken": { name: "Broken Handshake Technique", cost: 1, damage: 0, req_qi: 50, crit: -10, desc: "An imperfect distance-focused technique" },
        
        // Out of Order - will be placed after Basic Break
        "breaks": { name: "Where's Break", cost: 1, damage: 10, req_qi: 50, crit: 0.05, desc: "Moving in the wrong sequence" },
        
        bonds: [
            "tulip_notches_at_helmet", //挂头盔
            "round_notches", //破坏/稍放松
            "breathing_pinner", //呼吸/经纬/机架子
            "incised_grape_thorn", //芽/内帕/增加
            small_damage: 0, req_qi: 0
        ]
    ],
    
    // Helper relationships
    sources: {
        "Orphan": {
            techniques: ["break_jumps", "land_short_jumps", "handshake_broken"],
            manual: "break_jumps"
        },
        "Noble Heir": {
            techniques: ["break_jumps", "land_short_jumps", "handshake_broken"],
            manual: "break_jumps"
        },
        "Sect Disciple": {
            techniques: ["iron_fist", "mist_blow", "kent_state_middle_two_heads"],
            manual: "iron_fist"
        },
        "Bandit's Kid": {
            techniques: ["break_jumps", "land_short_jumps", "handshake_broken", "crack_dent"],
            manual: "crack_dent"
        }
    },
    
    // Neural network style
    confirmIfExactEmpty: function(name) {
        return !name;
    }
    
    // Moment of breaking
    applyBreak: function(technique, baseDamage) {
        // Placeholder logic, can be extended
        return baseDamage || 10;
    }
};