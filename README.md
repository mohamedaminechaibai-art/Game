🃏 Memory Match — Cards Game

A sleek, responsive, and interactive browser-based Memory Card Game built with HTML5, Tailwind CSS, Custom CSS3 3D Animations, and Vanilla JavaScript.

Match all pairs of cards in the fewest moves and fastest time possible!

✨ Features

Smooth 3D Card Flip Animations: Powered by CSS3 perspective and transform-style: preserve-3d with celebratory pop effects on matched pairs.

Three Difficulty Modes:

Easy: 12 Cards (6 Pairs)

Medium: 16 Cards (8 Pairs)

Hard: 20 Cards (10 Pairs)

Persistent High Scores (localStorage): Tracks and saves your lowest move count separately for each difficulty mode across browser sessions.

Live Timer & Move Counter: Automatically starts the clock on your first card flip and tracks every turn.

Unbiased Shuffling: Implements the Fisher-Yates shuffle algorithm to guarantee truly randomized card placement every round.

Automatic Image Fallback: Supports custom local images (.jpg/.png) while gracefully falling back to crisp emojis if an image file is missing.

Responsive Design: Adapts cleanly across mobile phones, tablets, and desktop screens.

📂 Project Structure

memory-cards-game/
├── index.html      # Main HTML layout, Tailwind setup, and Win Modal
├── styles.css      # 3D flip transitions, card styling, and match animations
├── script.js       # Game state, Fisher-Yates shuffle, timer, and localStorage logic
├── README.md       # Project documentation
└── assets/         # (Optional) Local card images (taoos.jpg, bear.jpg, etc.)


🚀 Getting Started

No build tools, package managers, or dependencies are required—just a modern web browser.

1. Clone the Repository

git clone https://github.com/your-username/memory-cards-game.git
cd memory-cards-game


2. Run the Game

Simply double-click index.html to open it in your browser, or

Use a local development server (such as the Live Server extension in VS Code) for instant reloads while editing.

🎨 Customizing the Cards

To use your own custom images instead of the default emoji fallbacks:

Place your .jpg or .png images in the root directory (or an images/ folder).

Open script.js and update the cardItems array at the top of the file:

const cardItems = [
  { img: "images/peacock.jpg", fallback: "🦚", name: "Peacock" },
  { img: "images/alien.jpg",   fallback: "👽", name: "Alien" },
  // Add or edit items here...
];


🛠️ Built With

HTML5 — Semantic structure

Tailwind CSS (CDN) — Responsive layout, glassmorphism UI, and win modal

CSS3 — 3D card perspective transforms and keyframe animations

JavaScript (ES6+) — DOM manipulation, game loop, and localStorage persistence

