// Ms. Katherine's welcome: shows one line at a time, then goes to the map.

// the nickname and girl picked on the character screen
const playerName = localStorage.getItem("playerName") || "friend";
const characterNumber = localStorage.getItem("chosenCharacter") || "1";

// show the girl you picked next to Ms. Katherine
const player = document.getElementById("player");
player.src = "images/char-" + characterNumber + ".png";

// if a picture is missing, hide it instead of showing a broken image icon
document.querySelectorAll(".person").forEach((img) => {
  img.addEventListener("error", () => {
    img.hidden = true;
  });
});

const line = document.getElementById("line");
const nextButton = document.getElementById("next");
const skipButton = document.getElementById("skip");

let current = 0;   // which line we're on

// puts the line on screen, with the player's name swapped in
function showLine() {
  line.textContent = story.intro[current].replaceAll("{name}", playerName);

  // on the last line, the button says where it's taking you
  if (current === story.intro.length - 1) {
    nextButton.textContent = "Go to the village";
  }
}

function goToMap() {
  window.location.href = "village.html";
}

nextButton.addEventListener("click", () => {
  if (current < story.intro.length - 1) {
    current++;
    showLine();
  } else {
    goToMap();
  }
});

skipButton.addEventListener("click", goToMap);

showLine();
nextButton.focus();   // so Enter or Space moves the story along right away