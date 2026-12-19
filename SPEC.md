# SPEC.MD - Murim Journey Game Specification

## GAME OVERVIEW
"A text-based open-world Murim (wuxia/cultivation) game in plain HTML/CSS/JS where players live and die in the Jianghu"

## CORE MECHANICS

### Power Scaling & Realms
**Progression Realms (Power from lowest to highest):**
1. Mortal Realm (various ranks: 1-9, based on base stats)
2. Third-Rate (Qi condensation begins)
3. Second-Rate (True Qi formation)
4. First-Rate (True Qi percolation)
5. Peak (True Qi core completed)
6. Transcendent (Qi becomes solidified)
7. Profound (Yin-Yang separation, spiritual weapons allowed)
8. Mythic (Nine Dragons align, realm transcendent)

**Each realm jump requires:**
- Correct foundational stage training
- Proficient technique mastery (80%+ success)
- Rare material acquisition
- Clean dantian (no qi deviation)

### Origins
- **Orphan**: Found by wandering beggar, taught basics, no family legacy
- **Noble Heir**: Wealth + family honor + sect connections
- **Sect Disciple**: Start with sect mentor/given technique
- **Bandit's Kid**: Tougher start, reputation problems, unusual techniques

### Lifestyle
**Aging System:**
- Years 0-10: Childhood (fast recovery but low combat)
- Years 11-30: Youth (peak physical)
- Years 31-50: Prime (combat peak, subtle degradation)
- Years 51-70: Middle-aged (qi decline)
- Years 71+: Elder (trembling hands, slow reflexes)

**Death Triggers:**
- Combat injuries
- Qi deviation (300% Qi damage, high death chance)
- Disease (10% death chance untreated)
- Old age (5% chance/year at 75+)
- Sect betrayal execution
- Duel challenge denied

**Rebirth Event:** Summary of legacy, carry limited resources to next life (gold <500, 1 item, +10 bonus)

## WORLD SYSTEMS

### Time System
- Daily: AI events, NPC progress
- Seasonally: Available herbs, weather effects
- Annually: Aging, realm advancement, milestones

### Combat System
**Turn-based combat:**
- Melee: Attack vs Defense
- Qi cost: 1-150 depending on technique
- Stance system: Aggressive (30% dmg, -40% def), Balanced, Defensive (-40% dmg, +60% def)
- Critical chance increases with power

### Item System
**Categories:**
- Weapons, Armor, Manuals, Pills, Herbs, Artifacts, Treasures, Materials

**Rarity:**
- Common (gray), Uncommon (green), Rare (blue), Epic (purple), Legendary (red), Mythic (gold)

### Crafting System
- Success rate = 50% + (level difference × 5%)
- Crafting levels: 1-10
- Items: Healing pills, weapons, artifacts, techniques

### NPC System
- NPC structure: ID, name, age, personality, goals, grudges, relationships, daily routine
- AI behavior: Track player history, fight when goals align
- Offscreen progress: NPCs fight each other, coordinate attacks

### Faction System
**Major factions:**
- **Orthodox**: Moral, seek balance (Heart of Jade, Azure Cloud, Verdant Cliffs)
- **Unorthodox**: Balance with no moral limits (Black Mist, Purple Shadows, Iron Blood)
- **Demonic**: Pure evil (Blood Tears, Black Lotus, Jade Bone)

**Interactions:**
- Joining: Reputation reduction, automatic allies
- Betrayal: Extreme reputation damage, death threat
- Wars: Minor bloodshed, territory changes
- Diplomacy: Requires ~50% lower reputation

### Events & Rumors
**Types:**
- Combat encounters (duels, bandits, bounty hunters)
- Discovery (rare items, maps)
- Conflict (NPC interactions)
- Climatic (sect attacks, secret techniques)
- Milestones (new realms, duels)

**Authoring:**
- No template events
- Specific narrative with choices
- Random tables for variety without repetition

## UI/UX DESIGN

### Visual Theme
**Dark Ink & Paper:**
- Background: Warm cream (#f5f0e1)
- Ink: Dark charcoal (#2c2c2c)
- Accent: Brown tones (#8b4513)
- Magic: Purple (#9b4dca)
- Danger: Deep red (#8b0000)
- Success: Dark green (#2e5e00)

### Mobile-first, Responsive
- 100% width on mobile, max-width 850px on desktop
- Touch-friendly buttons (min 44px height)
- Text input with explicit "Enter" button
- Landscape mode for 2-column layouts

### Interface Components
1. **Header**: Title, time (year/season), realm
2. **Main text**: Events, narrative, player choices
3. **Status bar**: Name, age, realm, qi, gold, reputation
4. **Action panel**: Inventory, map, quests, save manager
5. **Input section**: Text + Enter button
6. **Cheat console**: ⌨ toggle

**Design Principles:**
- Concrete, terse, specific, dry humor, cultural flavor
- No clichés: no "tapestry" or "little did they know"
- Human-readable code, clean, commented, data-driven
- Efficient DOM updates, minimal reflows

## TECHNICAL SPECIFICATIONS

### File Structure
```
Simple-Text-based-Adventure/
├── index.html       # Main HTML
├── style.css        # Styling
├── game.js          # Core engine
├── data/
│   ├── world.js     # World, factions
│   ├── items.js     # Items database
│   ├── npcs.js      # NPC system
│   ├── techniques.js # Realms, techniques
│   └── origins.js   # Origins data
├── SPEC.md          # This file
├── PROGRESS.md      # Progress tracker
├── DECISIONS.md     # Technical decisions
└── README.md        # Players' guide
```

### LocalStorage Structure
```javascript
{
  "slot1": { player stats, inventory, event, time }
  "slot2": { ... }
  "slot3": { ... }
  "slot4": { ... }
  "slot5": { ... }
}
```

### Cheat Console Commands
Prerequisites: ⌨ toggle
Commands: /help, give, setrealm, addqi, heal, gold, teleport, spawn, kill, setage, god, timeskip, unlockall, reset

## DEVELOPMENT PHILOSOPHY

### Design Principles
- A Dark Room, Fallen London, BitLife, Dwarf Fortress, Reigns, Choice of Games style
- Human voice, concrete, terse, specific, dry humor
- Unique names and settings, no stock fantasy
- Clean, commented, data-driven code
- Gameplay + mechanic working over flashy visuals

### Quality Rules
1. No script-generated phrases
2. Mobile/responsive optimized
3. Correct cheat list in README
4. Balance tested (early/late game)
5. Code conventions followed

### Data Management
- All data in JS arrays/objects
- Modular design
- Extensible for new content without rewrite

## GAME BALANCE

**Progression:**
- Each realm jump requires correct training + proficient technique + rare material
- Power scaling increases per realm
- Achievement milestones over stat grinding

**Combat:**
- Player advantage: 1.5x multiplier vs mid-tier mobs
- Special enemies may have debuffs
- Dungeons have difficulty tiers

**Economy:**
- Scarcity: wages lowered, rewards adjusted
- High-scoring items have hard ceilings
- Crafting needs patience, materials expensive

## PLAYER EXPERIENCE

**Opening:**
- Simple start, show choice
- Origin selection, meaningful first decisions
- Episodic milestones first hours

**Progression:**
- Immediate upgrades from origin/choice
- Quick UI for inventory
- Clear health/progress notifications
- Progress anchored in quest narrative

**Control Freedom:**
- Join sects anytime (if reputation allows)
- No linear skill tree
- Explore/join/leave/return

## IMMERSION

### NPC Details
- Names: Not fantasy stock (Yijing, Bapao Tiedan, etc.)
- Details: Guilds, occupations, appearance, habits

### Items
- Concrete descriptions where possible
- Unique rarity names: "Leaf of the Void", "Elder Blood Resin"
- Location-based and creator-based naming

## FINAL POLISH

### Pre-launch checklist:
- No script-generated phrases
- Mobile/responsive layout optimized
- Correct cheat list in README
- Game balance tested (early/late game)
- Code clean, commented

### Post-launch:
- More origins, locations, factions
- Free DLC-worthy expansions
- Playtest feedback integration
- Mod-friendly plugin system
