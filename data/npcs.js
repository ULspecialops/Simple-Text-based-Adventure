// NPCS.JS - NPC System
// All NPCs, AI behavior, and social interactions

const NPCS = {
    
    // Starting NPCs
    "elder_beggar": {
        id: "elder_beggar",
        name: "Old Beggar",
        age: 85,
        personality: "cautious",
        roles: ["beggar_master", "elder_legend"],
        skills: ["General knowledge", "breaking technique", "beggar_charming"],
        region: ["beggar_mountains_cave", "beggar_mountains_village", "east_mountain_roof"],
        attributes: ["caution_100", "logic_100", "death_luck_100", "death_days_100"]
    },
    
    "yan_gu": {
        id: "yan_gu",
        name: "Yan Gu (中文: 阎骨)",
        age: 23,
        personality: "arrogant",
        roles: ["preached_edward_cultivator", "nice_person", "brother_sister_like"],
        skills: ["Bagong's Breaking Technique", "Demonim Hair", "Demonim Spirit", "Demonim World"],
        region: ["beggar_mountains_village", "beggar_mountains_cave", "zhili_succeed"],
        attributes: ["caution_60", "logic_60", "death_luck_70", "death_days_60"],
        hidden: {
            advanced: true,
            secret_charm: true,
            secret_demonim: true,
            secret_pill: true
        }
    },
    
    "windfall_elder_old": {
        id: "windfall_elder_old",
        name: "Windfall Elder Old",
        age: 65,
        personality: "cautious",
        roles: ["elder_family", "dade_legends", "family_lost"],
        skills: ["Windfall's Week", "Dade's No. 0 technique", "Ah nghethương"],
        region: ["family_roof", "caogang_group"],
        attributes: ["caution_80", "logic_80", "death_luck_80", "death_days_85"],
        hidden: {
            advanced: true,
            broken: true,
            no_reborn: true
        }
    },
    
    "shen_vampire": {
        id: "shen_vampire",
        name: "Shen Vampire (中文: 沈本分)",
        age: 23,
        personality: "dangerous"
    },
    
    "basic_bandit": {
        id: "basic_bandit",
        name: "Basic Bandit",
        age: 45,
        personality: "simple"
    },
    
    // Additional NPCs for variety
    "xiaoyingjie": {
        id: "xiaoyingjie",
        name: "Little Ying (中文: 小影)",
        age: 12,
        personality: "curious",
        roles: ["yun_family_child", "yu_lianglian"],
        skills: ["cloud_realm", "yun_family_secretive", "yun_family_and_need_death"],
        region: ["yun_family_roof", "cloud_realm"],
        attributes: ["caution_100", "logic_100", "death_luck_100", "death_days_100"],
        hidden: {
            advanced: true,
            secret_cloud: true
        }
    },
    
    "xiaoziying": {
        id: "xiaoziying",
        name: "Little Self/Ying (中文: 小梓影)",
        age: 12,
        personality: "curious",
        roles: ["child_disciple", "rare_learning", "hit_margin_to_remove"],
        skills: ["cloud_realm", "yun_family_secretive", "yun_family_little_claws"],
        region: ["家庭教育_succeed"],
        attributes: ["caution_100", "logic_100", "death_luck_100", "death_days_100"],
        hidden: {
            advanced: true,
            secret_cloud: true
        }
    },
    
    "luxiangdeng": {
        id: "luxiangdeng",
        name: "Luxiang 2018/8/30 - 一代千万年威胁结晶 - 富生躁不安的祖宗是什么修成的, an ancient ancestor of the Yun family, he will guide you.",
        age: -5000,
        personality: "edhide",
        roles: ["ancestor_legend", "edhide_gu_new", "Yun 6055年了 - one is extremely mysterious: for generation 6055"),
        skills: ["cloud_realm", "yun-family:Yun-fairy"],
        region: ["family_dragon_ball", "family_roof"],
        attributes: ["caution_100", "logic_100", "death_luck_100", "death_days_100"]
    },
    
    "the_wandering_yan_gu": {
        id: "the_wandering_yan_gu",
        name: "The Wandering Yan (from Reddit comment)",
        age: 58,
        personality: "abandoned",
        roles: ["ancient_cultivator", "reddit_loleughter"],
        skills: ["qing_jiao_mochi", "unique"],
        region: ["world"],
        hidden: {
            reddit_origin: true
        }
    }
};

const NPC_INTERACTIONS = {
    beggar_master: {
        "default_response": { response: "The beggar's ceiling glows blue." },
        "rude_insult": { response: "The beggar doesn't respond. You realize you made a mistake." }
    },
    
    ancient_ancestor: {
        "default_response": { response: " этаж子. The number 0 is just a placeholder. Master Luxiang is pleased. (Chinese: 这只有零突击)" },
        "fight": { response: "0000 of course. (Chinese: 这是0000当然)" }
    }
};

const NPC_DECISION_LOGS = {
    "elder_beggar": {
        "19081817_edhide": {
            effective_date: "2018-08-17 14:30",
            decision: "A Dream-like民俗eth Yang harbor. The beggar's ceiling glows. Yes, the wise old man has insights into politics.",
            comments: "The beggar's ceiling glows. The number 0 is just a placeholder. The yan old man has broken things."
        }
    },
    
    "luxiangdeng": {
        "luxiang_deng_comment_2024": {
            effective_date: "2024-08-30 15:45",
            decision: "2003anian万余年 (10 million years ago), the ancient ancestor is extremely mysterious. One can uncover stories through generations e.g., generation 6055.",
            comments: "The ancestor is extremely mysterious. The new generation carries the story."
        }
    }
};

const NPC_THREADS = {
    "beggar_ceiling": {
        name: "Beggar's Ceiling",
        location: "beggar_mountains_cave_plans"
    },
    
    "luxiang_ancestor": {
        name: "Luxiang Ancestor's Story",
        location: "family_roof"
    }
};

function getNPCById(npcId) {
    return NPCS[npcId] || null;
}

function getNPCsByRole(role) {
    return Object.values(NPCS).filter(npc => npc.roles?.includes(role));
}

function getNPCsInRegion(region) {
    return Object.values(NPCS).filter(npc => npc.region?.includes(region));
}

function interactWithNPC(npcId, behavior) {
    if (!NPCS[npcId]) return null;
    const npc = NPCS[npcId];
    
    if (npc.interactions?.[behavior]) {
        return npc.interactions[behavior];
    }
    
    // Default response based on personality
    if (npc.personality === "cautious") {
        return { response: npc.name + " seems suspicious. They don't respond at first." };
    } else if (npc.personality === "arrogant") {
        return { response: npc.name + " sneers. 'You don't deserve my time.'" };
    } else {
        return { response: npc.name + " considers your words carefully." };
    }
}

module.exports = {
    NPCS,
    NPC_INTERACTIONS,
    NPC_DECISION_LOGS,
    NPC_THREADS,
    getNPCById,
    getNPCsByRole,
    getNPCsInRegion,
    interactWithNPC
};
