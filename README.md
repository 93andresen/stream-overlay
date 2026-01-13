# Warhammer Stream Overlay

A sleek, Warhammer-themed stream overlay for displaying player names, factions, and live-updating scores during your Warhammer 40K or Age of Sigmar streams.

![Warhammer Overlay Preview](https://via.placeholder.com/800x450?text=Warhammer+Stream+Overlay)

## Features

- **Dual Player Support**: Display two players with their names, factions, and scores
- **Live Score Updates**: Real-time score tracking with smooth animations
- **Faction Theming**: Automatic color schemes for different Warhammer factions
- **Warhammer Aesthetic**: Dark, metallic design with golden accents
- **Keyboard Shortcuts**: Quick score adjustments without mouse
- **Persistent Settings**: Saves configuration between sessions
- **Stream Mode**: Clean overlay view without controls
- **WebSocket Support**: Advanced integration for automated updates

## Quick Start

1. Open [`index.html`](index.html) in your web browser
2. Configure player names, factions, and scores using the control panel
3. For streaming, add `?stream` to the URL (e.g., `index.html?stream`)
4. Add the browser source to your streaming software

## Setup in Streaming Software

### OBS Studio

1. Open OBS Studio
2. Click the "+" button in the Sources panel
3. Select "Browser Source"
4. Configure the source:
   - **URL**: Path to [`index.html`](index.html) (or hosted version)
   - **Width**: 1920
   - **Height**: 1080
   - **FPS**: 30
   - **Custom CSS**: (Leave empty)
5. For stream mode, add `?stream` to the URL
6. Click OK

### Streamlabs Desktop

1. Open Streamlabs Desktop
2. Click "+" in the Sources panel
3. Select "Browser Source"
4. Configure:
   - **URL**: Path to [`index.html`](index.html)
   - **Width**: 1920
   - **Height**: 1080
5. Add `?stream` parameter for clean overlay
6. Click "Done"

## Usage

### Control Panel

The control panel (bottom of screen) allows you to:

- **Player Names**: Enter custom names for each player
- **Faction Selection**: Choose from Imperium, Chaos, Xenos, Aeldari, Orks, or Tyranids
- **Score Adjustment**: Set scores manually (0-999)

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `1` | Increase Player 1 score by 1 |
| `2` | Increase Player 2 score by 1 |
| `Q` | Decrease Player 1 score by 1 |
| `W` | Decrease Player 2 score by 1 |
| `R` | Reset both scores to 0 |

*Note: Shortcuts don't work while typing in input fields*

### Stream Mode

Add `?stream` to the URL to hide the control panel:

```
index.html?stream
```

This provides a clean overlay perfect for streaming.

## Faction Themes

The overlay automatically applies faction-specific colors:

- **Imperium**: Blue and gold
- **Chaos**: Red and brass
- **Xenos**: Green and bronze
- **Aeldari**: Purple and silver
- **Orks**: Green and copper
- **Tyranids**: Orange and chitin

## Advanced Features

### WebSocket Integration

For automated updates from external tools, enable WebSocket support:

```
index.html?stream&websocket=ws://localhost:8080
```

Send JSON updates:

```json
{
  "player1": {
    "name": "Commander",
    "faction": "imperium",
    "score": 5
  },
  "player2": {
    "name": "Warlord",
    "faction": "chaos",
    "score": 3
  }
}
```

### JavaScript API

Access the overlay programmatically:

```javascript
// Get overlay instance
const overlay = window.warhammerOverlay;

// Update player data
overlay.setPlayerData(1, {
    name: 'New Name',
    faction: 'imperium',
    score: 10
});

// Get current data
const player1 = overlay.getPlayerData(1);
console.log(player1); // { name: '...', faction: '...', score: ... }
```

### Custom Events

Listen for overlay updates:

```javascript
window.addEventListener('overlayUpdate', (event) => {
    console.log('Update:', event.detail);
    // { player: 1, property: 'score', value: 5 }
});
```

## Customization

### Changing Colors

Edit faction colors in [`styles.css`](styles.css):

```css
.player-panel.imperium {
    border-image: linear-gradient(45deg, #0066cc, #004499, #0066cc) 1;
}
```

### Adding Factions

1. Add faction to `factionData` in [`script.js`](script.js):

```javascript
custom: { symbol: '🎯', name: 'Custom Faction' }
```

2. Add CSS styling in [`styles.css`](styles.css):

```css
.player-panel.custom {
    border-image: linear-gradient(45deg, #ff00ff, #aa00aa, #ff00ff) 1;
}
```

3. Add option to HTML select elements

### Modifying Layout

Adjust player panel positions in [`styles.css`](styles.css):

```css
.player-1 {
    top: 30px;    /* Distance from top */
    left: 30px;   /* Distance from left */
}

.player-2 {
    top: 30px;    /* Distance from top */
    right: 30px;  /* Distance from right */
}
```

## File Structure

```
warhammer-overlay/
├── index.html          # Main overlay HTML
├── styles.css          # Warhammer-themed styling
├── script.js           # Interactive functionality
├── README.md           # This file
└── task.md            # Project task list
```

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Edge 80+
- Safari 13+

## Troubleshooting

### Overlay not transparent in OBS

1. Ensure browser source dimensions match your canvas (1920x1080)
2. Check that CSS `background: transparent` is set
3. Use `?stream` mode to hide control panel background

### Scores not updating

1. Check browser console for errors (F12)
2. Ensure JavaScript is enabled
3. Try refreshing the browser source in OBS

### Keyboard shortcuts not working

1. Click on the overlay to focus it
2. Ensure you're not typing in a control panel input
3. Check for conflicting browser extensions

### Settings not saving

1. Check if localStorage is enabled in your browser
2. Ensure you're not in private/incognito mode
3. Try using a different browser

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Warhammer 40,000 and Age of Sigmar are trademarks of Games Workshop
- Fonts: Cinzel (serif) and Roboto Condensed (sans-serif) from Google Fonts
- Inspired by the Warhammer community's passion for the hobby

---

**Ready to battle? Load up the overlay and may the Emperor protect your streams!** ⚔️