// ORIGINS.JS - Starting Backgrounds
// All origins are accessible and customizable

const ORIGINS = {
    orphan: {
        id: "orphan",
        name: "Wandering Beggar",
        description: "Found abandoned at the mountain pass, adopted by an elderly beggar who taught you to survive. You know the mountains better than most elders do.",
        starting_stats: {
            gold: 5,
            qi: 80,
            health: 90,
            health_regeneration: 5,
            hidden_advantages: ["Survival Instinct", "Mountain Knowledge"],
            disavantages: ["No Birth Protection", "Family Legacy is Lost"]
        },
        skills: ["Basic Survival"],
        equipment: [{}],
        initial_dungeon: "beggar_mountains_cave",
        traits: ["resourceful"]
    },
    
    noble_heir: {
        id: "noble_heir",
        name: "Noble Heir",
        description: "Born into the prestigious Yun family. Your elders demand excellence, but you see opportunity to forge your own path.",
        starting_stats: {
            gold: 50,
            qi: 120,
            health: 120,
            health_regeneration: 10,
            hidden_advantages: ["Family Contracts", "Access to Literature"],
            disavantages: ["Family Expectation", "Political Vendetta"]
        },
        skills: ["The Way of Tianqiong's Legacy", "A Simple But Dangerous Art"],
        equipment: [{}],
        initial_dungeon: "yun_family_shrine",
        traits: ["aristocratic"]
    },
    
    sect_disciple: {
        id: "sect_disciple",
        name: "Sect Disciple",
        description: "You were accepted into the Azure Trung sect as a young disciple. Your elders teach you how to succeed in the Jianghu—skills that will help you become a warrior, but will also isolate you from commoners.",
        starting_stats: {
            gold: 25,
            qi: 100,
            health: 110,
            health_regeneration: 15,
            hidden_advantages: ["Sect Disguise", "Sect Ranking System"],
            disavantages: ["Sect Honor", "Sect Life/Death Collecting"]
        },
        skills: ["Combat Experience"],
        equipment: [{}],
        initial_dungeon: "azure_trung_library",
        traits: ["prepared"]
    },
    
    bandit: {
        id: "bandit",
        name: "Bandit's Child",
        description: "As a child, you learned the art of survival in the mountain mountains. You grew up learning to hide in shadows, steal from the strong, and survive until you could strike.",
        starting_stats: {
            gold: 10,
            qi: 70,
            health: 140,
            health_regeneration: 8,
            hidden_advantages: ["Stealth Expert", "Wilderness Navigation"],
            disavantages: ["No Social Order", "Death Threat"]
        },
        skills: ["Introduction to Breathing", "Effective Cripples' Understanding"],
        equipment: [{}],
        initial_dungeon: "bandit_veil",
        traits: ["abandoned"]
    }
};

const ORIGIN_PLANS = {
    orphan: {
        name: "The Orphan's Path",
        skills: ["Survival Skills", "Spiritary editing", "Beggar's Burden"],
        initial_decision: "Should open a temple or camp site, giving access to 30-40% success rate Opening Demon's Cultivation. Has the largest selection of hidden advantages to go elsewhere or deepen their formed families.",
        all_options: {
            options: [
                {
                    text: "abandoning_many_people", 
                    benefit: "Show more potential via a hidden road in secret. Allows for deeper demon cultivation.",
                    cost: "loses fame, gains secrets"
                }
            ],
            ending: "An orphan could become a monk, a merchant, or a villain. What you choose is entirely up to you."
        }
    },
    
    noble_heir: {
        name: "The Noble Heir's Path",
        skills: ["Arrogance Relief", "Cultivation Paths Theories", "Demons come history"],
        initial_decision: "Should weaponize family resources to elevate to Demon Cultivation. Unlock the family's asset ops and find hidden demons in their history.",
        all_options: {
            options: [
                {
                    text: "serve_in_family_plane", 
                    benefit: "Succeed in passing on and forbed the rich to demons, replacing their force on the family. Requires emotional discipline.",
                    cost: "Sacrifices private fun, denies family prestige"
                }
            ],
            ending: "A noble heir could become a ruler, a merchant, or a monk. What you choose is entirely up to you."
        }
    },
    sect_disciple: {
        name: "The Sect Disciple's Path",
        skills: ["Sanctuary Analysis", "Sect minds system", "Little wild hunt"],
        initial_decision: "Should weaponize sect resources to elevate to Demon Cultivation. Leverage sect extended power, find creatured members, and overcome sect命运的dreamed纹理.",
        all_options: {
            options: [
                {
                    text: "switch_soul_private", 
                    benefit: "Engage in the sect's.workflow to elevate demons. Uncover personal systems with Tallen—women guide demon cultivation.",
                    cost: "Sect disgrace, family death, personal suicides"
                }
            ],
            ending: "A sect disciple could become a noble, a beggar, or a master. What you choose is entirely up to you."
        }
    },
    bandit: {
        name: "The Bandit's Child's Path",
        skills: ["Banditbart Beware Breaking", "Successful Forgeries", "Soldier"],
        initial_decision: "Should weaponize life skills to elevate to Demon Cultivation. Connect secrets, raise over all humans in human, and initiate Demon’s walks.",
        all_options: {
            options: [
                {
                    text: "bound_intent_current_air_both", 
                    benefit: "Leverage skills to halide demons and strengthen outcomes. Use invisibility to rejuvenate demon powers.",
                    cost: "No mercy, family abandonment, family harm"
                }
            ],
            ending: "A bandit's kid could become a ninja, a merchant, or a elder. What you choose is entirely up to you."
        }
    }
};

module.exports = {
    ORIGINS,
    ORIGIN_PLANS
};
