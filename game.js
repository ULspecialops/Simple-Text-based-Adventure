// GAME.JS - Core Game Engine
// Main game logic for Murim Journey

// --- GLOBAL STATE ---
let gameState = {
    player: {
        name: "",
        age: 0,
        realm: "mortal",
        qi: 100,
        max_qi: 100,
        health: 100,
        max_health: 100,
        gold: 0
    }
};

let worldState = {
    currentLocation: "beggar_mountains_cave",
    time: {
        year: 2018,
        month: 8,
        day: 17,
        season: "summer"
    }
};

let uiElements = {
    output: document.getElementById("text-output"),
    playerName: document.getElementById("player-name"),
    currentRealm: document.getElementById("current-realm"),
    currentQi: document.getElementById("current-qi"),
    playerGold: document.getElementById("player-gold"),
    currentHealth: document.getElementById("current-health")
};

// --- INITIALIZATION ---

function initGame() {
    log("Game initialized");
    checkForSave();
    
    // Set up keyboard listeners
    document.addEventListener("keydown", handleKeyboard);
}

function checkForSave() {
    const savedGame = localStorage.getItem("murim_save");
    if (savedGame) {
        try {
            const parsed = JSON.parse(savedGame);
            gameState = parsed.gameState;
            log("Save loaded");
        } catch (e) {
            log("Save corrupted, starting fresh");
        }
    }
}

// --- GAME LOG ---

function log(message) {
    console.log(message);
    if (uiElements.output) {
        const line = document.createElement("div");
        line.textContent = message;
        line.className = "log-entry";
        uiElements.output.appendChild(line);
        uiElements.output.scrollTop = uiElements.output.scrollHeight;
    }
}

function updateUI() {
    if (!uiElements.playerName) return;
    
    uiElements.playerName.textContent = gameState.player.name || "Unknown Cultivator";
    uiElements.currentRealm.textContent = gameState.player.realm;
    uiElements.currentQi.textContent = `${gameState.player.qi}/${gameState.player.max_qi}`;
    uiElements.playerGold.textContent = gameState.player.gold;
    uiElements.currentHealth.textContent = `${gameState.player.health}/${gameState.player.max_health}`;
}

// --- COMMAND PROCESSING ---

function handleKeyboard(event) {
    const input = document.getElementById("text-input");
    if (!input) return;
    
    if (event.key === "Enter" && document.activeElement === input) {
        submitCommand(input.value);
        input.value = "";
    }
}

function submitCommand(inputValue) {
    const command = (inputValue || document.getElementById("text-input")?.value || "").trim();
    if (!command) return;
    
    processCommand(command);
}

function processCommand(command) {
    const lowerCmd = command.toLowerCase();
    
    // Check for navigation
    const locationMatch = Object.entries(WORLD.locations).find(([id, loc]) => 
        command.includes(loc.name.toLowerCase()) || command.includes(id.replace(/_/g, " "))
    );
    
    if (locationMatch) {
        const [locId, locInfo] = locationMatch;
        changeLocation(locId);
        return;
    }
    
    // Check for help
    if (lowerCmd === "help" || lowerCmd === "h") {
        showHelp();
        return;
    }
    
    // Check for save/load
    if (lowerCmd === "save") {
        saveGame();
        return;
    }
    
    // Check for combat
    if (lowerCmd.includes("attack")) {
        log("You gather your spirit for combat!");
        return;
    }
    
    // Default: log as text
    log(`> ${command}`);
}

// --- LOCATION SYSTEM ---

function changeLocation(locationId) {
    if (!WORLD.locations[locationId]) {
        log("Location not found");
        return;
    }
    
    worldState.currentLocation = locationId;
    const locInfo = WORLD.locations[locationId];
    
    log(`\n${locInfo.name}: ${locInfo.description}`);
    log(`Qi Level: ${locInfo.qi_level}`);
    
    // Check for location specials
    if (locInfo.unique_events) {
        log(`[!] Special contents in this area`);
    }
    
    if (locInfo.quest_giver) {
        log(`[!] A quest is told here`);
    }
    
    if (locInfo.secret_room) {
        log(`[!] A secret room exists...`);
    }
    
    updateUI();
}

// --- SYSTEM FUNCTIONS ---

function showHelp() {
    log("Commands:");
    log("  help    - Show this help");
    log("  save    - Save your game");
    log("  move <location> - Travel to a location");
    log("  attack  - Start combat");
    log("  sleep   - Rest and recover");
    log("  eat     - Eat food");
}

function saveGame() {
    const saveData = {
        gameState,
        worldState,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem("murim_save", JSON.stringify(saveData));
    log("Game saved!");
}

function loadGame() {
    const saveData = localStorage.getItem("murim_save");
    if (saveData) {
        const parsed = JSON.parse(saveData);
        gameState = parsed.gameState;
        worldState = parsed.worldState;
        log("Game loaded!");
        updateUI();
    } else {
        log("No save file found");
    }
}

// --- WRAPPER FOR IMPORTED MODULES ---

if (typeof WEATHER !== "undefined") {
    // Weather system integration
}

if (typeof CRAFTING !== "undefined") {
    // Crafting system integration
}

// Initialize on load
document.addEventListener("DOMContentLoaded", initGame);
