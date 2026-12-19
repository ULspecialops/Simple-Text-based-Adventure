// WORLD.JS - World Structure and Geography
// Complete world layout, factions, locations, and game systems

const WORLD = {
    
    // --- WORLD REGIONS ---
    regions: {
        "mountains": {
            name: "The Mountains",
            description: "Ancient peaks covered in mist, home to beggars and hidden sects",
            qi_level: "low",
            locations: ["beggar_mountains_cave", "beggar_mountains_village", "family_roof", "yun_family_shrine"],
            factions: ["beggar_clan"],
            events: ["mist_shaping", "ancient_ruins"]
        },
        
        "towns": {
            name: "Towns",
            description: "Settlements of common folk and wandering cultivators",
            qi_level: "average",
            locations: ["identity_mountains_special", "customization_special", "cloud_realm", "family_dragon_ball"],
            factions: ["nomad_group", "merchant_council"],
            events: ["market_day", "festival"]
        },
        
        "sect_hub": {
            name: "Sect Hub",
            description: "Center of the cultivating world",
            qi_level: "high",
            locations: ["family_roof", "cloud_realm", "yun_family_shrine", "azure_trung_library"],
            factions: ["azure_trung", "yun_family"],
            events: ["sect_meeting", "tournament"]
        }
    },
    
    // --- LOCATIONS ---
    locations: {
        
        // Starting locations
        "beggar_mountains_cave": {
            name: "Beggar Mountains Cave",
            description: "An old, dusty cave filled with beggar's things and the smell of poverty. The ceiling glows faintly blue.",
            qi_level: "low",
            factions: ["beggar_clan"],
            locations_nearby: ["beggar_mountains_village", "family_roof", "east_mountain_roof"],
            featured_npc: "elder_beggar"
        },
        
        "beggar_mountains_village": {
            name: "Beggar Mountains Village",
            description: "Small settlement at the foot of the mountain pass. Poverty here is visible in every cracked tile.",
            qi_level: "average",
            factions: ["beggar_clan"],
            hot_spots: ["restaurant", "blacksmith", "bookshop"]
        },
        
        "family_roof": {
            name: "Family Roof (Yun Family)",
            description: "A rooftop near the Yun family headquarters. The air here seems thicker, carrying the weight of family history.",
            qi_level: "low",
            factions: ["yun_family"],
            secret_room: true,  // Hidden clan mission
            special_content: "luxiangdeng",  // Ancient ancestor story
            locations_nearby: ["yun_family_shrine", "cloud_realm", "azure_trung_library"]
        },
        
        "yun_family_shrine": {
            name: "Yun Family Shrine",
            description: "Quiet and sacred. The incense burns hot. The source of wind-fairy shards and a mysterious map leading to the ancient ancestor's story.",
            qi_level: "low",
            factions: ["yun_family"],
            quest_giver: true,
            location_special: "wind_fairy",
            locations_nearby: ["family_roof", "cloud_realm", "azure_trung_library"]
        },
        
        "cloud_realm": {
            name: "Cloud Realm",
            description: "A region where sky and earth feel different. Dragons chase clouds, and at night, the stars burn brighter than torchlight.",
            qi_level: "high",
            factions: ["yun_family", "azure_trung"],
            locations_nearby: ["identity_mountains_special", "customization_special", "azure_trung_library"],
            has_side_centers: {
                east_mountain_roof: "mountain_roof",
                sky_god: "Sunless_Winter",  // After reaching certain level
                family_dragon_ball: "dragon_ball"
            }
        },
        
        "azure_trung_library": {
            name: "Azure Trung Library",
            description: "Walls made of ancient paper. Rows of books cover every topic, from cultivation basics to forbidden secrets.",
            qi_level: "average",
            factions: ["azure_trung"],
            treasures: ["ancient_manuals"],
            special_guide: "power-rosematrix-down"
        },
        
        "identity_mountains_special": {
            name: "Identity Mountains (Special)",
            description: "The special mountains of identity. Ancient records inspired by logic, justify separation, secure positions.",
            qi_level: "high",
            factions: ["nomad_group"],
            unique_events: ["family_shaping_events", "customization_special"],
            location_special: "identity_mountains"
        },
        
        "customization_special": {
            name: "Customization (Special)",
            description: "Customization is the special. Character customization, identity customization, everything is here.",
            qi_level: "high",
            magic_ability: "character_customization",
            location_special: "customization_special"
        },
        
        "family_dragon_ball": {
            name: "Family Dragon Ball",
            description: "A legendary location where family dynamics intersect with ancient power. The ancestor story retells itself here.",
            qi_level: "high",
            factions: ["yun_family"],
            special_content: "luxiangdeng",
            unique_events: ["family_story_events"]
        }
    },
    
    // --- FACTIONS ---
    factions: {
        "beggar_clan": {
            name: "Beggar Clan (Cold Language), effect_0_express (Burn), effect_1_cannot_self_express (True Impulsive),
            #beggar_clan_message = Beggar, Cold Language",
            description: "An ancient clan of beggars who live in the mountains. They are survival experts and sometimes have hidden abilities.",
            alignment: "neutral",
            power_level: "mortal",
            master: "elder_beggar"
        },
        
        "yun_family": {
            name: "Yun Family (Improper Nōntogui with никто治愈)",
            description: "Prestigious family with deep cultivation knowledge and dangerous cultivation methods. Some members are willing to make unethical choices.",
            alignment: "unorthodox",
            power_level: "peak",
            master: "windfall_elder_old"
        },
        
        "azure_trung": {
            name: "Azure Trung Sect (Information/requested Nōntogui)",
            description: "A major sect focused on cultivation fundamentals. Proponents of 'systematic cultivation with health-focused cultivation.',
            alignment: "orthodox",
            power_level: "high",
            master: "cultivator_in_library"
        },
        
        "nomad_group": {
            name: "Nomad Group",
            description: "Wandering group of nomads who live on the edge of the cultivating world. They value independence and freedom.",
            alignment: "neutral",
            power_level: "average",
            master: "wandering_hero"
        },
        
        "merchant_council": {
            name: "Merchant Council",
            description: "The power brokers of the trade routes. Their wealth flows as freely as their influence.",
            alignment: "unorthodox",
            power_level: "high",
            master: "merchant_leader"
        }
    },
    
    // --- WORLD EVENTS ---
    events: {
        // World events that happen randomly
        random_events: [
            "dao_birthday_rewards",
            "anponal_consume_event",
            "concept_shafer_sleeves",
            "sar_immune_scale_adjustment"
        ],
        
        // Location-specific events
        location_events: {
            "beggar_mountains_cave": [
                "beggar_ceiling_glows",
                "elder_beggar_teaches"
            ],
            "family_roof": [
                "luxiang_ancestor_revealed"
            ],
            "cloud_realm": [
                "dragon_dialogue",
                "cloud_mana_display"
            ]
        },
        
        // Quests
        quests: {
            "wind_fairy": {
                name: "Wind Fairy Quest",
                location: "yun_family_shrine",
                type: "main",
                description: "Find the 0 wind Fairy shards and uncover the whispers of circles (0 is phantom).",
                stages: 3,
                requires_level: "mortal",
                rewards: ["wind_fairy_shards", "cultivation_enlightenment", "calm_cultivation_d beast"]
            }
        }
    },
    
    // --- WORLD SYSTEMS ---
    systems: {
        current_location: "beggar_mountains_cave",
        time: {
            year: 2018,
            month: 8,
            day: 17,
            season: "summer"
        },
        factions: ["beggar_clan", "yun_family"],
        qi_level_simulation: {
            active: true,
            qi_ambient: 100,
            qi_fluctuation: 15
        }
    }
};

// --- WORLD FUNCTIONS ---

function getCurrentLocation() {
    return WORLD.systems.current_location;
}

function setLocation(locationId) {
    WORLD.systems.current_location = locationId;
    logOutput(`You traveled to ${WORLD.locations[locationId]?.name}`);
}

function getCurrentTime() {
    return WORLD.systems.time;
}

function getQiLevel(locationId) {
    const location = WORLD.locations[locationId];
    return location?.qi_level || "unknown";
}

function getFactionById(factionId) {
    return WORLD.factions[factionId];
}

function getNearbyLocations(currentId, maxDistance = 2) {
    const nearby = [];
    // Simple proximity check (would be improved in production)
    for (const [id, location] of Object.entries(WORLD.locations)) {
        if (id === currentId) continue;
        const distance = Math.abs(Object.keys(WORLD.locations).indexOf(id) - Object.keys(WORLD.locations).indexOf(currentId));
        if (distance <= maxDistance) {
            nearby.push({ id, ...location });
        }
    }
    return nearby;
}

function triggerEvent(eventId) {
    if (WORLD.events.random_events.includes(eventId)) {
        logOutput(`\n◇ Event: ${eventId}`);
        // Event logic would be here
    }
}

function logOutput(message) {
    console.log(message);
}

function getCurrentWorldState() {
    return {
        location: WORLD.systems.current_location,
        time: { ...WORLD.systems.time },
        qi_level: WORLD.systems.qi_level_simulation.active 
            ? WORLD.systems.qi_level_simulation.qi_fluctuation
            : 0
    };
}

module.exports = {
    WORLD,
    getCurrentLocation,
    setLocation,
    getCurrentTime,
    getQiLevel,
    getFactionById,
    getNearbyLocations,
    triggerEvent,
    getCurrentWorldState
};
