// ITEMS.JS - Item Database
// All items, rarity, stats, and crafting data

const ITEMS = {
    
    // Weapons
    "broken_sword": {
        name: "Old Broken Sword",
        description: "Rusted blade from an old person's collection. Good practice, bad flexibility.",
        type: "weapon",
        rarity: "common",
        power: 10,
        ability: null,
        uses: 100,
        range: 15,
        half_reach: 80
    },
    
    "long_sword": {
        name: "Long Yellow-sword",
        description: "Average blade, good for any battle situation.",
        type: "weapon",
        rarity: "uncommon",
        power: 25,
        ability: null,
        uses: 300,
        range: 30,
        half_reach: 70
    },
    
    "fine_blade": {
        name: "Fine Blade",
        description: "A high-quality crafted blade.",
        type: "weapon",
        rarity: "rare",
        power: 45,
        ability: "Flaming effect (+10 prestige when equipped)",
        uses: 500,
        range: 50,
        half_reach: 55
    },
    
    "cooler_shaper": {
        name: "Co cooler shaper",
        type: "tool",
        uses: 1000,
        range: 0,
        rarity: "common",
        power: 0,
        ability: "Gather wood (80% success)",
        half_reach: 100
    },
    
    "spiral_small": {
        name: "Spiral Small",
        type: "item",
        uses: 10,
        range: 0,
        rarity: "common",
        power: 0,
        ability: "Spiral shape allows shaper for gear",
        half_reach: 0
    },
    
    "good_butchered_chakra_root": {
        name: "Good butchered chakra root",
        type: "consumable",
        uses: 1,
        range: 0,
        rarity: "common",
        power: 20,
        ability: "Restore 50 health",
        half_reach: 0
    },
    
    "fine_chakra_root": {
        name: "Fine chakra root",
        type: "consumable",
        uses: 1,
        range: 0,
        rarity: "uncommon",
        power: 40,
        ability: "Restore 120 health and 30 qi",
        half_reach: 0
    },
    
    "unique_fine_chakra_root": {
        name: "Unique fine chakra root",
        type: "rare_item",
        range: 0,
        rarity: "rare",
        power: 0,
        ability: "Restores 200 health and 50 qi, might trigger artifact",
        half_reach: 0
    },
    
    "rare_if_fine_chakra_root": {
        name: "Rare if fine chakra root??",
        type: "rare_item",
        range: 0,
        rarity: "rare",
        power: 0,
        ability: "Might reveal hidden divine root artifact",
        half_reach: 0
    },
    
    // Roots (for crafting)
    "sharpen_ginseng": { name: "Sharpen Ginseng", type: "root", value: 10, rarity: "common" },
    "clear_ginseng": { name: "Clear Ginseng", type: "root", value: 20, rarity: "uncommon" },
    "fragile_ginseng": { name: "Fragile Ginseng", type: "root", value: 40, rarity: "rare" },
    "rare_root_typed": { name: "Rare root typed", type: "root", value: 80, rarity: "epic" },
    "realm_class_root": { name: "Realm class root", type: "root", value: 200, rarity: "legendary" },
    "hard_root": { name: "Hard root", type: "root", value: 50, rarity: "uncommon" },
    "spiritual_ginseng": { name: "Spiritual Ginseng", type: "root", value: 150, rarity: "epic" }
};

const CRAFTING_SPECIALISTS = {
    "smith": { specialize: ["tool"], success_rate: 0.8 },
    "tailor": { specialize: ["armor"], success_rate: 0.7 },
    "herborist": { specialize: ["pills"], success_rate: 0.75 },
    "scholar": { specialize: ["manuals"], success_rate: 0.85 },
    "all": { specialize: ["all"], success_rate: 0.6 }
};

const SPECIALIZED_CRAFTING = {
    // Smithing
    "nice_badger_bar": {
        name: "{{nice}} badger bar",
        type: "bar",
        requires: { "check_simples": "scholar", "tool_adjusted": "smith", "x2_qi": "all" },
        success_rate: 50
    },
    
    // Alchemy
    "elixir_keywork": {
        name: "elixir keywork",
        type: "potion",
        requires: { "clear_ginseng": 2, "spiritual_ginseng": 1 },
        effect: "Restore 100% qi and health",
        rarity: "rare"
    },
    
    // Armor
    "white_ochre_muqi_armor": {
        name: "white ochre muqi armor",
        type: "armor",
        requires: { "root design": "tailor", "wither_cold": "scholar", "white_ochre_muqi_bar": "smith" },
        effect: "Replace ceil with 90% ceil. Boost armor by +5 and skill by +1. Grants 5% rez to mid-level suspect. Transcending injury cause.",
        rarity: "epic"
    },
    
    // Additional example
    "broken_sad_sapling_hair_flower_dragon_ball": {
        name: "broken sad sapling hair flower dragon ball",
        type: "archaic_root",
        effect: "May trigger auralist",
        rarity: "legendary"
    },
    
    "cheap_factory_bars": {
        name: "Cheap factory bars",
        type: "bar",
        requires: { "sharpen_ginseng": 10, "water_heat_bar": 2 },
        effect: "New type of bar, requires additional crafting structure",
        rarity: "common"
    }
};

function getItemBase(itemName) {
    return ITEMS[itemName] || null;
}

function getAllItems() {
    return Object.entries(ITEMS).map(([key, val]) => ({
        name: key,
        ...val
    }));
}

function getItemsByType(type) {
    return getAllItems().filter(item => item.type === type);
}

function getRarityColor(rarity) {
    switch (rarity) {
        case "common": return "#7f8c8d";
        case "uncommon": return "#27ae60";
        case "rare": return "#2980b9";
        case "epic": return "#9b59b6";
        case "legendary": return "#e74c3c";
        default: return "#7f8c8d";
    }
}

module.exports = {
    ITEMS,
    CRAFTING_SPECIALISTS,
    SPECIALIZED_CRAFTING,
    getItemBase,
    getAllItems,
    getItemsByType,
    getRarityColor
};
