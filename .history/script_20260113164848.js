// Warhammer Stream Overlay - Live Update Script
class WarhammerOverlay {
    constructor() {
        this.players = {
            1: {
                name: 'Commander',
                faction: 'imperium',
                score: 0
            },
            2: {
                name: 'Warlord',
                faction: 'chaos',
                score: 0
            }
        };
        
        this.factionData = {
            imperium: { symbol: '⚔️', name: 'Imperium' },
            chaos: { symbol: '👹', name: 'Chaos' },
            xenos: { symbol: '👽', name: 'Xenos' },
            aeldari: { symbol: '🔮', name: 'Aeldari' },
            orks: { symbol: '💀', name: 'Orks' },
            tyranids: { symbol: '🦠', name: 'Tyranids' }
        };
        
        this.init();
    }
    
    init() {
        this.loadFromStorage();
        this.bindEvents();
        this.updateDisplay();
        this.checkStreamMode();
        
        // Add keyboard shortcuts
        this.setupKeyboardShortcuts();
        
        console.log('Warhammer Overlay initialized');
    }
    
    // Load settings from localStorage
    loadFromStorage() {
        const saved = localStorage.getItem('warhammerOverlay');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.players = { ...this.players, ...data };
            } catch (e) {
                console.warn('Failed to load saved settings:', e);
            }
        }
    }
    
    // Save settings to localStorage
    saveToStorage() {
        localStorage.setItem('warhammerOverlay', JSON.stringify(this.players));
    }
    
    // Bind control panel events
    bindEvents() {
        // Player 1 controls
        const p1NameInput = document.getElementById('control-p1-name');
        const p1FactionSelect = document.getElementById('control-p1-faction');
        const p1ScoreInput = document.getElementById('control-p1-score');
        
        // Player 2 controls
        const p2NameInput = document.getElementById('control-p2-name');
        const p2FactionSelect = document.getElementById('control-p2-faction');
        const p2ScoreInput = document.getElementById('control-p2-score');
        
        // Player 1 event listeners
        if (p1NameInput) {
            p1NameInput.addEventListener('input', (e) => {
                this.updatePlayer(1, 'name', e.target.value);
            });
            p1NameInput.value = this.players[1].name;
        }
        
        if (p1FactionSelect) {
            p1FactionSelect.addEventListener('change', (e) => {
                this.updatePlayer(1, 'faction', e.target.value);
            });
            p1FactionSelect.value = this.players[1].faction;
        }
        
        if (p1ScoreInput) {
            p1ScoreInput.addEventListener('input', (e) => {
                this.updatePlayer(1, 'score', parseInt(e.target.value) || 0);
            });
            p1ScoreInput.value = this.players[1].score;
        }
        
        // Player 2 event listeners
        if (p2NameInput) {
            p2NameInput.addEventListener('input', (e) => {
                this.updatePlayer(2, 'name', e.target.value);
            });
            p2NameInput.value = this.players[2].name;
        }
        
        if (p2FactionSelect) {
            p2FactionSelect.addEventListener('change', (e) => {
                this.updatePlayer(2, 'faction', e.target.value);
            });
            p2FactionSelect.value = this.players[2].faction;
        }
        
        if (p2ScoreInput) {
            p2ScoreInput.addEventListener('input', (e) => {
                this.updatePlayer(2, 'score', parseInt(e.target.value) || 0);
            });
            p2ScoreInput.value = this.players[2].score;
        }
    }
    
    // Update player data
    updatePlayer(playerNum, property, value) {
        this.players[playerNum][property] = value;
        this.updateDisplay();
        this.saveToStorage();
        
        // Trigger custom event for external integrations
        window.dispatchEvent(new CustomEvent('overlayUpdate', {
            detail: { player: playerNum, property, value }
        }));
    }
    
    // Update the display
    updateDisplay() {
        // Update Player 1
        this.updatePlayerDisplay(1);
        
        // Update Player 2
        this.updatePlayerDisplay(2);
    }
    
    // Update individual player display
    updatePlayerDisplay(playerNum) {
        const player = this.players[playerNum];
        const panel = document.querySelector(`.player-${playerNum}`);
        const nameEl = document.getElementById(`player${playerNum}-name`);
        const factionEl = document.getElementById(`player${playerNum}-faction`);
        const scoreEl = document.getElementById(`player${playerNum}-score`);
        const iconEl = document.getElementById(`player${playerNum}-faction-icon`);
        const symbolEl = iconEl?.querySelector('.faction-symbol');
        
        // Update name
        if (nameEl) nameEl.textContent = player.name;
        
        // Update faction name
        if (factionEl) factionEl.textContent = this.factionData[player.faction]?.name || 'Unknown';
        
        // Update score with animation
        if (scoreEl) {
            const currentScore = parseInt(scoreEl.textContent);
            const newScore = player.score;
            
            if (currentScore !== newScore) {
                scoreEl.classList.add('updating');
                setTimeout(() => {
                    scoreEl.textContent = newScore;
                    setTimeout(() => {
                        scoreEl.classList.remove('updating');
                    }, 200);
                }, 100);
            }
        }
        
        // Update faction icon
        if (symbolEl) {
            symbolEl.textContent = this.factionData[player.faction]?.symbol || '❓';
        }
        
        // Update panel styling for faction
        if (panel) {
            // Remove all faction classes
            Object.keys(this.factionData).forEach(faction => {
                panel.classList.remove(faction);
            });
            // Add current faction class
            panel.classList.add(player.faction);
        }
    }
    
    // Set up keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Only respond if not typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
            
            switch(e.key) {
                case '1':
                    this.incrementScore(1);
                    break;
                case '2':
                    this.incrementScore(2);
                    break;
                case 'q':
                case 'Q':
                    this.decrementScore(1);
                    break;
                case 'w':
                case 'W':
                    this.decrementScore(2);
                    break;
                case 'r':
                case 'R':
                    this.resetScores();
                    break;
            }
        });
        
        console.log('Keyboard shortcuts active:');
        console.log('- Press 1: Increment Player 1 score');
        console.log('- Press 2: Increment Player 2 score');
        console.log('- Press Q: Decrement Player 1 score');
        console.log('- Press W: Decrement Player 2 score');
        console.log('- Press R: Reset both scores');
    }
    
    // Increment score
    incrementScore(playerNum) {
        const newScore = this.players[playerNum].score + 1;
        this.updatePlayer(playerNum, 'score', newScore);
        
        // Update control panel
        const scoreInput = document.getElementById(`control-p${playerNum}-score`);
        if (scoreInput) scoreInput.value = newScore;
    }
    
    // Decrement score
    decrementScore(playerNum) {
        const newScore = Math.max(0, this.players[playerNum].score - 1);
        this.updatePlayer(playerNum, 'score', newScore);
        
        // Update control panel
        const scoreInput = document.getElementById(`control-p${playerNum}-score`);
        if (scoreInput) scoreInput.value = newScore;
    }
    
    // Reset scores
    resetScores() {
        this.updatePlayer(1, 'score', 0);
        this.updatePlayer(2, 'score', 0);
        
        // Update control panels
        document.getElementById('control-p1-score').value = 0;
        document.getElementById('control-p2-score').value = 0;
    }
    
    // Check for stream mode in URL
    checkStreamMode() {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('stream') || urlParams.has('overlay')) {
            document.body.classList.add('stream-mode');
            console.log('Stream mode activated - controls hidden');
        }
    }
    
    // External API for other scripts
    getPlayerData(playerNum) {
        return { ...this.players[playerNum] };
    }
    
    setPlayerData(playerNum, data) {
        Object.assign(this.players[playerNum], data);
        this.updateDisplay();
        this.saveToStorage();
    }
    
    // Method to update from external source (like OBS browser source)
    updateFromExternal(data) {
        if (data.player1) {
            Object.assign(this.players[1], data.player1);
        }
        if (data.player2) {
            Object.assign(this.players[2], data.player2);
        }
        this.updateDisplay();
        this.saveToStorage();
    }
}

// Initialize overlay when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.warhammerOverlay = new WarhammerOverlay();
});

// WebSocket support for live updates (optional)
class OverlayWebSocket {
    constructor(overlay) {
        this.overlay = overlay;
        this.ws = null;
        this.reconnectInterval = null;
    }
    
    connect(url = 'ws://localhost:8080') {
        try {
            this.ws = new WebSocket(url);
            
            this.ws.onopen = () => {
                console.log('WebSocket connected');
                if (this.reconnectInterval) {
                    clearInterval(this.reconnectInterval);
                    this.reconnectInterval = null;
                }
            };
            
            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.overlay.updateFromExternal(data);
                } catch (e) {
                    console.warn('Invalid WebSocket message:', e);
                }
            };
            
            this.ws.onclose = () => {
                console.log('WebSocket disconnected');
                this.attemptReconnect(url);
            };
            
            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
            };
        } catch (e) {
            console.error('Failed to connect WebSocket:', e);
            this.attemptReconnect(url);
        }
    }
    
    attemptReconnect(url) {
        if (!this.reconnectInterval) {
            console.log('Attempting to reconnect in 5 seconds...');
            this.reconnectInterval = setTimeout(() => {
                this.reconnectInterval = null;
                this.connect(url);
            }, 5000);
        }
    }
    
    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
        if (this.reconnectInterval) {
            clearInterval(this.reconnectInterval);
        }
    }
}

// Auto-connect WebSocket if enabled via URL parameter
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const wsUrl = urlParams.get('websocket');
    
    if (wsUrl && window.warhammerOverlay) {
        window.overlaySocket = new OverlayWebSocket(window.warhammerOverlay);
        window.overlaySocket.connect(wsUrl);
        console.log(`WebSocket auto-connect enabled: ${wsUrl}`);
    }
});