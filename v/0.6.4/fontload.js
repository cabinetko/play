// Preload the pixel fonts before Phaser builds its first text objects (external file: CSP script-src 'self').
if (document.fonts && document.fonts.load) { document.fonts.load('16px VT323'); document.fonts.load('16px "Press Start 2P"'); }
