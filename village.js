// Every place on the map, in the order you unlock them.
// left/top/width/height are percentages of the map picture,
// measured from village-map.png, so they line up with the drawn buildings.
const places = [
  { name: "Bakery",         page: "bakery.html",   left: 8.0,  top: 52.9, width: 18.0, height: 26.7 },
  { name: "Flower shop",    page: "flowers.html",  left: 29.9, top: 54.7, width: 16.5, height: 26.1 },
  { name: "Lantern houses", page: "lanterns.html", left: 13.7, top: 22.4, width: 21.1, height: 24.3 },
  { name: "Post office",    page: "mail.html",     left: 38.5, top: 21.1, width: 18.5, height: 29.2 },
  { name: "Library",        page: "library.html",  left: 61.3, top: 36.1, width: 18.5, height: 24.9 },
  { name: "Clock tower",    page: "clock.html",    left: 56.8, top: 3.7,  width: 16.0, height: 27.4 },
  { name: "Town hall",      page: "townhall.html", left: 75.6, top: 2.5,  width: 18.8, height: 26.7 }
];

// How many levels the player has finished (0 if they just started).
// Every place up to that number is open, the rest stay locked.
const levelsDone = Number(localStorage.getItem("levelsDone")) || 0;

const map = document.getElementById("map");

places.forEach((place, index) => {
  const button = document.createElement("button");
  button.className = "place";
  button.style.left = place.left + "%";
  button.style.top = place.top + "%";
  button.style.width = place.width + "%";
  button.style.height = place.height + "%";

  const isOpen = index <= levelsDone;

  if (isOpen) {
    button.setAttribute("aria-label", place.name);
    button.addEventListener("click", () => {
      localStorage.setItem("currentLevel", index);   // tells the level page which place you clicked
      window.location.href = "level.html";
    });

    // the next place to play gets a glow and a bouncing "Play here!" sign
    if (index === levelsDone) {
      button.classList.add("next-up");
      button.setAttribute("aria-label", place.name + ", play here next");
    }
  } else {
    // still focusable, so screen reader users hear that it exists but is locked
    button.classList.add("locked");
    button.setAttribute("aria-label", place.name + ", locked");
    button.setAttribute("aria-disabled", "true");
  }

  map.appendChild(button);
});

// ---------- My badges button ----------

// a button in the corner that shows how many badges you have, and opens your badge page
const badgesButton = document.createElement("button");
badgesButton.type = "button";
badgesButton.className = "badges-button";
badgesButton.textContent = "My badges " + Math.min(levelsDone, places.length) + "/" + places.length;
badgesButton.addEventListener("click", () => {
  window.location.href = "badges.html";
});
document.body.appendChild(badgesButton);