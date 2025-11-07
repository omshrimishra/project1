// Typewriter effect
const text = "Front-End Developer | Dreamer | Futuristic Designer ⚡";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 70);
  }
}
window.onload = typeEffect;