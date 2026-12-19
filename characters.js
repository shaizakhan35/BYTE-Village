// The girls players can choose from, in the same order as the cards in the picture.
// left / top / width / height are percentages of the picture, so each button sits
// exactly on top of its drawn card (measured from characters-bg.png).
const characters = [
  { description: "Girl with a braid and a lavender cardigan, holding a laptop", left: 3.7,  width: 13.3 },
  { description: "Girl in a pink kurta and dupatta, holding a tablet",          left: 17.2, width: 13.2 },
  { description: "Girl in a lavender hijab, holding a coding book",             left: 30.6, width: 12.9 },
  { description: "Girl in a wheelchair with headphones and a laptop",           left: 43.6, width: 12.7 },
  { description: "Girl with hearing aids, holding tea and a phone",             left: 56.5, width: 12.9 },
  { description: "Girl with a ponytail and a backpack covered in pins",         left: 69.6, width: 13.2 },
  { description: "Girl with curly hair in a yellow t-shirt and jeans",          left: 83.0, width: 13.3 },
];

// all the cards are at the same height in the picture
const cardTop = 38.7;
const cardHeight = 39.5;

const row = document.getElementById("characters");

// one invisible button per drawn card
characters.forEach((character, index) => {
  const card = document.createElement("button");
  card.className = "character-card";
  card.setAttribute("aria-label", character.description);

  card.style.left = character.left + "%";
  card.style.width = character.width + "%";
  card.style.top = cardTop + "%";
  card.style.height = cardHeight + "%";

  // not picked yet (screen readers announce this as "not pressed")
  card.setAttribute("aria-pressed", "false");

  // when clicked, pick this girl
  card.addEventListener("click", () => selectCharacter(card, index));
  
  row.appendChild(card);
});

// Picks one girl: glow on her card, glow off everyone else, and remember her
function selectCharacter(chosenCard, index) {
  // switch every card off first
  document.querySelectorAll(".character-card").forEach((card) => {
    card.classList.remove("selected");
    card.setAttribute("aria-pressed", "false");
  });

  // then switch the clicked one on
  chosenCard.classList.add("selected");
  chosenCard.setAttribute("aria-pressed", "true");

  // save her number (1 to 7) so other pages know who the user picked
  localStorage.setItem("chosenCharacter", index + 1);
  
  updateStartButton();   // picking a girl might make Start clickable
  
}

// ---------- name box + Start button ----------

const nameBox = document.getElementById("player-name");
const startButton = document.getElementById("start");
const startForm = document.getElementById("start-form");

// Start only works once a girl is picked AND a name is typed
function updateStartButton() {
  const picked = localStorage.getItem("chosenCharacter") !== null;
  const named = nameBox.value.trim() !== "";
  startButton.disabled = !(picked && named);
}

// check again every time they type
nameBox.addEventListener("input", updateStartButton);

// start fresh: no girl picked when the page opens
localStorage.removeItem("chosenCharacter");

// pressing Start (or Enter in the name box)
startForm.addEventListener("submit", (event) => {
  event.preventDefault();   // stop the form from reloading the page
  localStorage.setItem("playerName", nameBox.value.trim());
    window.location.href = "intro.html";   // Ms. Katherine's welcome, then the map
});

