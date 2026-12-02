// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails";
import "controllers";
import "@popperjs/core";
import "bootstrap";
import confetti from "canvas-confetti";

console.log("Isso é um JS no application.js");

document.addEventListener("turbo:load", () => {
  confetti({ particleCount: 75, origin: { y: 1 / 3 }, disableForReducedMotion: true });
});

document.addEventListener("turbo:before-cache", () => confetti.reset());
