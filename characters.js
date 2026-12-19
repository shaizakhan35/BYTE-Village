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
characters.forEach((character) => {
  const card = document.createElement("button");
  card.className = "character-card";
  card.setAttribute("aria-label", character.description);

  card.style.left = character.left + "%";
  card.style.width = character.width + "%";
  card.style.top = cardTop + "%";
  card.style.height = cardHeight + "%";

  row.appendChild(card);
});