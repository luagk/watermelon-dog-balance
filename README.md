# Watermelon Dog Balance

Watermelon Dog Balance is a browser-based game inspired by the adorable "Dog with a Watermelon Helmet" meme, which I absolutely love. Players must keep a dog balanced on a board over a barrel as long as possible. The game works on desktop with keyboard controls and on mobile by touching the screen.

It is a simple, fun project showcasing basic physics, rendering, and input handling using HTML5 Canvas, JavaScript, and CSS.

---

## Table of Contents

* [Project Structure](#project-structure)
* [Customization](#customization)
* [Controls](#controls)
* [Running the Game](#running-the-game)
* [License](#license)

---

## Project Structure

```
watermelon-dog/
├── index.html          # Main page
├── assets/
│   └── dog.png         # Character image
├── css/
│   └── style.css       # Styles and animations
└── js/
    ├── config.js       # Editable settings: difficulty, titles, visuals
    ├── physics.js      # Board physics engine
    ├── renderer.js     # Handles Canvas rendering
    ├── particles.js    # Particle effects
    ├── titles.js       # Timer-based title system
    └── game.js         # Main loop, state management, and event handling
```

---

## Customization

### Difficulty Settings

Edit `js/config.js` to adjust speed, board damping, and tilt sensitivity.

### Titles by Time

The game features several achievement titles depending on how long you stay balanced. Examples include:

```js
titles: [
  { minSeconds:  0, title: '🍉 Novato na Melancia' },
  { minSeconds: 15, title: '🌊 Surfista de Barril' },
  { minSeconds: 30, title: '⚖️ Equilibrista em Treino' },
  { minSeconds: 50, title: '🐾 Cão Acrobata' },
  { minSeconds: 75, title: '🏆 Mestre do Equilíbrio' },
  { minSeconds:120, title: '👑 Lenda da Prancha' },
]
```

Only a few key milestones are shown, but the system is flexible for adding more.

### Character Image

Place a PNG in `assets/` and adjust size in `config.js`:

```js
dogImageSrc: 'assets/your_image.png',
dogDrawWidth: 76,
dogDrawHeight: 114
```

---

## Controls

| Action     | Keyboard            | Mobile Touch   |
| ---------- | ------------------- | -------------- |
| Move Left  | `ArrowLeft` or `A`  | Tap left side  |
| Move Right | `ArrowRight` or `D` | Tap right side |

---

## Running the Game

**VS Code:** Use Live Server to run `index.html`.

**Python:**

```bash
cd watermelon-dog
python3 -m http.server 8080
```

**Node.js:**

```bash
npx serve .
```

Do not open via `file://` URL — a local server is required for assets to load correctly.

---

## License

This project is open-source and free to use, modify, and distribute.
