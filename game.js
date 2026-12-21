// GAME.JS - Core Game Engine
// Main game logic for Murim Journey
// Refactored for Choice-of-Games style UI and Module Scope fix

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
        gold: 0,
        reputation: 0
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

// --- INITIALIZATION ---

/**
 * Initializes the game, loads saves, and prepares the UI.
 */
export function initGame() {
    console.log("Murim Journey: Initializing...");
    checkForSave();
    updateUI();
    
    // Set up keyboard listeners
    document.addEventListener("keydown", handleKeyboard);
    
    // Start the game loop (simulation of time/events)
    startEngineLoop();
}

function checkForSave() {
    const savedGame = localStorage.getItem("murim_save");
    if (savedGame) {
        try {
            const parsed = JSON.parse(savedGame);
            gameState = parsed.gameState;
            worldState = parsed.worldState;
            console.log("Game loaded from memory.");
        } catch (e) {
            console.log("Save corrupted. Starting a new life in the Jianghu.");
        }
    }
}

// --- GAME LOOP ---

function startEngineLoop() {
    // Time-based progression loop
    setInterval(() => {
        // In a real game, this would handle NPC routines and time passage
    }, 60000);
}

// --- COMMAND PROCESSING ---

function handleKeyboard(event) {
    const input = document.getElementById("command-input");
    if (!input) return;
    
    if (event.key === "Enter" && document.activeElement === input) {
        submitCommand(input.value);
        input.value = "";
    }
}

/**
 * The primary way players interact via text.
 */
export function submitCommand(inputValue) {
    const command = (inputValue || "").trim();
    if (!command) return;
    
    console.log(`> ${command}`);
    processCommand(command.toLowerCase());
}

function processCommand(command) {
    // 1. Navigation
    const locationMatch = Object.entries(WORLD.locations).find(([id, loc]) => 
        command.includes(loc.name.toLowerCase()) || command.includes(id.replace(/_/g, " "))
    );
    
    if (locationMatch) {
        const [locId, locInfo] = locationMatch;
        changeLocation(locId);
        return;
    }
    
    // 2. Help
    if (command === "help" || command === "h") {
        showHelp();
        return;
    }
    
    // 3. Save
    if (command === "save") {
        saveGame();
        return;
    }
    
    // 4. Cheat / Admin (Internal check)
    if (command.startsWith("/")) {
        processCheatCommand(command);
        return;
    }
    
    // 5. Default: Narrative Response (Simulation)
    log("The winds of the Jianghu do not respond to your words yet. Try moving to a location or choosing an action.", "system-msg");
}

// --- LOCATION SYSTEM ---

export function changeLocation(locationId) {
    if (!WORLD.locations[locationId]) {
        log("That place does not exist in the maps of men.", "system-msg");
        return;
    }
    
    worldState.currentLocation = locationId;
    const locInfo = WORLD.locations[locationId];
    
    // Clear previous text and show new location info
    renderNarrative(`
        <p class="loc-name">${locInfo.name}</p>
        <p>${locInfo.description}</p>
    `);
    
    if (locInfo.qi_level) {
        log(`Cultivation Essence: ${locInfo.qi_level}`, "system-msg");
    }
    
    if (locInfo.unique_events) {
        log(`[!] Special contents in this area`, "system-msg");
    }
    
    if (locInfo.quest_giver) {
        log(`[!] A quest is told here`, "system-msg");
    }
    
    if (locInfo.secret_room) {
        log(`[!] A secret room exists...`, "system-msg");
    }
    
    updateUI();
}

// --- NARRATIVE RENDERING (CHOICE OF GAMES STYLE) ---

/**
 * Replaces the main story output with new text.
 */
export function renderNarrative(htmlContent) {
    const output = document.getElementById("story-output");
    if (!output) return;
    
    output.innerHTML = htmlContent;
    
    // Auto-scroll
    output.scrollTop = output.scrollHeight;
}

/**
 * Adds a choice button to the narrative section.
 */
export function addChoice(text, callback) {
    const container = document.getElementById("choices-container");
    if (!container) return;
    
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = text;
    btn.onclick = () => {
        // Clear existing choices
        container.innerHTML = '';
        callback();
    };
    
    container.appendChild(btn);
}

// --- STATE MANAGEMENT ---

export function saveGame() {
    const saveData = {
        gameState,
        worldState,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem("murim_save", JSON.stringify(saveData));
    log("Your progress is etched in stone (Saved).", "system-msg");
}

export function loadGame() {
    const saved = localStorage.getItem("murim_save");
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState = parsed.gameState;
        worldState = parsed.worldState;
        updateUI();
        log("Memory of the past returns (Loaded).");
    } else {
        log("No save file found.");
    }
}

export function startGame(originId) {
    const origin = ORIGINS[originId];
    if (!origin) return;
    
    const nameInput = prompt("What shall your name be in this life?", "Unnamed Wanderer");
    gameState.player.name = nameInput || "Unknown";
    gameState.player.age = origin.starting_stats.age || 16;
    gameState.player.gold = origin.starting_stats.gold || 0;
    gameState.player.qi = origin.starting_stats.qi || 100;
    gameState.player.max_qi = origin.starting_stats.qi || 100;
    gameState.player.health = origin.starting_stats.health || 100;
    gameState.player.max_health = origin.starting_stats.health || 100;
    
    changeLocation(origin.initial_dungeon || "beggar_mountains_cave");
    
    renderNarrative(`
        <p>Your journey begins as a ${origin.name}.</p>
        <p>${origin.description}</p>
    `);
}

// --- UI UPDATES ---

function updateUI() {
    if (!gameState.player) return;
    
    const p = gameState.player;
    document.getElementById("player-name").textContent = p.name;
    document.getElementById("cultivation-realm").textContent = p.realm;
    document.getElementById("health-stat").textContent = `${p.health}/${p.max_health}`;
    document.getElementById("qi-stat").textContent = `${p.qi}/${p.max_qi}`;
    document.getElementById("gold-stat").textContent = p.gold;
    
    // Header updates
    document.getElementById("current-location").textContent = WORLD.locations[worldState.currentLocation]?.name || "Unknown";
    document.getElementById("current-date").textContent = `${worldState.time.year} - ${worldState.time.season}`;
}

function log(message, className = "log-entry") {
    const output = document.getElementById("story-output");
    if (output) {
        const p = document.createElement("p");
        p.className = className;
        p.textContent = message;
        output.appendChild(p);
        output.scrollTop = output.scrollHeight;
    }
}

function showHelp() {
    renderNarrative(`
        <p class="event-header">❓ Guidance for the Wanderer</p>
        <p>The path is long. Commands:</p>
        <ul>
            <li><strong>move [location]</strong> - Travel to a place.</li>
            <li><strong>save</strong> - Record your path.</li>
            <li><strong>attack</strong> - Engage in combat.</li>
            <li><strong>help</strong> - This text.</li>
        </ul>
    `);
}

function processCheatCommand(cmd) {
    const parts = cmd.split(" ");
    const action = parts[0];
    
    if (action === "/heal") {
        gameState.player.health = gameState.player.max_health;
        log("Your wounds close like skin on a peach.", "system-msg");
        updateUI();
    } else if (action === "/gold") {
        const val = parseInt(parts[1]) || 100;
        gameState.player.gold += val;
        log(`Wealth added: ${val} gold.`, "system-msg");
        updateUI();
    } else if (action === "/reset") {
        localStorage.removeItem("murim_save");
        location.reload();
    } else {
        log("Unknown command or insufficient authority.", "system-msg");
    }
}

// --- ATTACH TO WINDOW (CRITICAL FIX FOR HTML ONCLICK) ---
// In ES modules, we must explicitly attach to window for HTML attributes to work
window.startGame = startGame;
window.submitCommand = submitCommand;
window.toggleCheatConsole = () => {
    const cc = document.getElementById('cheat-console');
    if (cc) cc.classList.toggle('hidden');
};
window.submitCheatCommand = processCheatCommand;
window.changeLocation = changeLocation;
window.addChoice = addChoice;
window.renderNarrative = renderNarrative;
window.updateUI = updateUI;
window.saveGame = saveGame;
window.loadGame = loadGame;
window.log = log;

// Module Exports
export { 
    gameState, 
    worldState, 
    initGame, 
    startGame, 
    submitCommand, 
    changeLocation, 
    renderNarrative, 
    addChoice,
    saveGame,
    loadGame
};
