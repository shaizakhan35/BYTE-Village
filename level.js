// One page for every level. It reads which place you clicked on the map,
// then plays that level's story from story.js.

const playerName = localStorage.getItem("playerName") || "friend";
const characterNumber = localStorage.getItem("chosenCharacter") || "1";

// which level to show (saved by the map when you clicked a building)
const levelNumber = Number(localStorage.getItem("currentLevel")) || 0;
const level = story.levels[levelNumber];

// swaps {name} for the player's nickname
function fill(text) {
  return text.replaceAll("{name}", playerName);
}

// ---------- the people ----------

const keeper = document.getElementById("keeper");
keeper.src = level.keeperImage;
keeper.alt = level.keeper + ", the shopkeeper";

document.getElementById("player").src = "images/char-" + characterNumber + ".png";
document.getElementById("place-name").textContent = level.place;
document.title = level.place + " - Byte Village";

// hide any picture that's missing instead of showing a broken icon
document.querySelectorAll(".person").forEach((img) => {
  img.addEventListener("error", () => {
    img.hidden = true;
  });
});

// ---------- the conversation ----------

// the shopkeeper explains her problem, then teaches you the skill.
// each step is: who's talking, and what they say
const steps = [];

level.problem.forEach((text) => {
  steps.push({ speaker: level.keeper, text: text });
});

level.lesson.forEach((text) => {
  steps.push({ speaker: level.keeper, text: text });
});

const speaker = document.getElementById("speaker");
const line = document.getElementById("line");
const example = document.getElementById("example");
const nextButton = document.getElementById("next");

let current = 0;

function showStep() {
  const step = steps[current];
  speaker.textContent = step.speaker;
  line.textContent = fill(step.text);

  // the code example only shows on the very last line
  const isLastStep = current === steps.length - 1;
  example.hidden = !isLastStep;
  example.textContent = level.example;
}

nextButton.addEventListener("click", () => {
  if (current < steps.length - 1) {
    current++;
    showStep();
  } else {
    // after Rosa's story, go learn in the workshop
    window.location.href = "workshop.html";
  }
});

document.getElementById("back").addEventListener("click", () => {
  window.location.href = "village.html";
});

showStep();
nextButton.focus();