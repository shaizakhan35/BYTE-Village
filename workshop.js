// The workshop: a few small lessons. Each one has a task, and Run checks your code with real Python.

const playerName = localStorage.getItem("playerName") || "friend";
const levelNumber = Number(localStorage.getItem("currentLevel")) || 0;
const level = story.levels[levelNumber];
const steps = level.workshop;

// each place has its own workshop picture and sign.
// if a shop's picture isn't made yet, use the bakery one for now
const sceneImage = document.querySelector(".scene-bg");
sceneImage.addEventListener("error", () => {
  sceneImage.src = "images/workshop-bakery.png";
}, { once: true });
sceneImage.src = level.workshopImage;
document.querySelector(".sign-label").textContent = level.signLabel;
document.title = level.place + " workshop - Byte Village";

const editor = document.getElementById("editor");
const runButton = document.querySelector(".on-button");
const output = document.querySelector(".output");
const rosaSays = document.querySelector(".rosa-says");
const example = document.getElementById("example");
const nextStepButton = document.getElementById("next-step");

// which lesson you're on, saved so you can come back to it later
const stepKey = "workshopStep-" + levelNumber;
let current = Number(localStorage.getItem(stepKey)) || 0;

// swaps {name} for the player's nickname
function fill(text) {
  return text.replaceAll("{name}", playerName);
}

// ---------- showing a lesson on the card ----------

function showStep() {
  const step = steps[current];

  document.getElementById("lesson-title").textContent = step.title;
  document.getElementById("lesson-text").textContent = step.lesson;
  example.textContent = step.example;
  document.getElementById("task").textContent = step.task;

  // one dot per lesson: green for done, empty for not yet
  const dots = document.getElementById("steps");
  dots.innerHTML = "";
  steps.forEach((s, index) => {
    const dot = document.createElement("span");
    dot.className = index < current ? "step-dot done" : "step-dot";
    dots.appendChild(dot);
  });
  const count = document.createElement("span");
  count.className = "step-text";
  count.textContent = (current + 1) + " of " + steps.length;
  dots.appendChild(count);

  // start each lesson with a clean board and sign
  editor.value = "";
  output.textContent = "";
  output.classList.remove("has-error");
  nextStepButton.hidden = true;
  rosaSays.textContent = "Write some code on the board, then press Run!";
}

// ---------- loading Python ----------

// Python takes a few seconds to load the first time, so Run waits until it's ready
let python = null;
runButton.disabled = true;

showStep();
output.textContent = "Warming up the oven...";

loadPyodide().then((loaded) => {
  python = loaded;
  runButton.disabled = false;
  output.textContent = "";
});

// ---------- running and checking the code ----------

async function runCode() {
  const printed = [];   // every line the code prints ends up in here

  // whenever Python prints something, catch it instead of sending it to the console
  python.setStdout({ batched: (text) => printed.push(text) });

  // a fresh, empty start every time, so variables from an earlier Run don't stick around
  const fresh = python.globals.get("dict")();

  try {
    await python.runPythonAsync(editor.value, { globals: fresh });
  } catch (error) {
    // the code had a mistake: say where it is and how to fix it, on the sign and from Rosa
    const problem = friendlyError(error.message, editor.value);
    const where = problem.lineNumber ? "Oops! Look at line " + problem.lineNumber + "." : "Oops!";
    output.classList.add("has-error");
    output.textContent = where + "\n" + problem.hint;
    rosaSays.textContent = "Almost! " + problem.hint;
    return;
  }

  // the code ran, so show what it printed
  output.classList.remove("has-error");
  output.textContent = printed.join("\n");
  output.classList.toggle("small", printed.length > 1);   // smaller letters when there's more than one line

  // now check it against this lesson's task
  const notYet = checkTask(steps[current], editor.value, printed);

  if (notYet) {
    rosaSays.textContent = notYet;
  } else {
    rosaSays.textContent = fill(steps[current].praise);
    finishStep();
  }
}

// Checks the code against the task. Gives back what Rosa should say if it's not right yet, or null if it is.
function checkTask(step, code, printed) {
  const check = step.check;
  const shown = printed.join("\n").trim();
  const lines = shown === "" ? [] : shown.split("\n");
  const printCount = (code.match(/print\s*\(/g) || []).length;

  // nothing on the sign at all
  if (shown === "") {
    // they made a function but never used it
    if (code.includes("def ")) {
      return "You made the function, but didn't use it yet! Write its name with ( ) at the end, with no spaces before it.";
    }
    return "My sign is still empty! Use print() to put something on it.";
  }

  // they ran the example without changing it
  if (code.trim() === step.example.trim()) {
    return "That's my example! Now change it to do your task.";
  }

  // common mistakes for this lesson, each with its own tip
  for (const mistake of step.mistakes || []) {
    const outputMatches = mistake.output === undefined || shown === mistake.output;
    const codeMatches = mistake.codeHas === undefined || code.includes(mistake.codeHas);
    const codeMissing = mistake.codeLacks === undefined || !code.includes(mistake.codeLacks);
    if (outputMatches && codeMatches && codeMissing) {
      return mistake.say;
    }
  }

  // things the code has to use, and a tip for each one
  const tips = {
    "print(": "Use print() to put words on my sign.",
    "\\n": "Put \\n inside the quotes where the new line should start.",
    "+": "Use a + to join them together.",
    ",": "Use a comma between the words and the number.",
    "-": "Use a - to take away.",
    "*": "Use * to multiply.",
    "//": "Use // to share things out evenly.",
    "%": "Use % to find what's left over.",
    "(": "Put brackets ( ) around the part Python should do first.",
    "==": "Use == to check if two things are the same.",
    ">": "Use > to check if something is bigger.",
    ">=": "Use >= for \"bigger than or the same as\".",
    "if": "Use if to let your code make a choice.",
    "else": "Add else: for when the if isn't true.",
    "elif": "Use elif to check another choice.",
    "[": "Make a list with square brackets [ ].",
    "[0]": "The first thing in a list is at [0].",
    "len(": "Use len() to count what's in a list.",
    ".append(": "Use .append() to add to the end of a list.",
    "for": "Use a for loop so Python repeats it for you.",
    "range(": "Use range() to say how many times to repeat.",
    " in ": "Use for ... in ... to go through the list.",
    "return": "Use return to give the answer back from the function."
  };
  for (const piece of check.codeHas || []) {
    if (!code.includes(piece)) {
      return "Almost! " + (tips[piece] || "Try using " + piece + " in your code.");
    }
  }

  // a line that starts with a space, like the one after "\n Tart"
  const allRows = printed.join("\n").split("\n");
  const spacedRow = allRows.findIndex((row) => row.startsWith(" "));
  if (spacedRow !== -1) {
    return "So close! Line " + (spacedRow + 1) + " starts with an extra space. Start the words straight away.";
  }

  if (check.prints !== undefined && printCount !== check.prints) {
    return "It looks right, but use exactly " + check.prints + " print() for this one.";
  }

  if (check.minLines !== undefined && lines.length < check.minLines) {
    return "I only see " + lines.length + " line on my sign. I need " + check.minLines + "!";
  }

  if (check.output !== undefined && shown !== check.output) {
    return compareOutput(check.output, shown);
  }

  return null;
}

// Explains exactly how the sign is different from what the shopkeeper wanted
function compareOutput(wanted, shown) {
  if (shown.toLowerCase() === wanted.toLowerCase()) {
    return "So close! Check your capital letters.";
  }

  // a line that's right except for spaces at the start (like a space after \n)
  const wantedRows = wanted.split("\n");
  const shownRows = shown.split("\n");
  for (let i = 0; i < Math.min(wantedRows.length, shownRows.length); i++) {
    if (shownRows[i] !== wantedRows[i] && shownRows[i].trim() === wantedRows[i]) {
      return "So close! Line " + (i + 1) + " has an extra space at the start. After \\n, start the words straight away.";
    }
  }
  if (shown.replace(/\s/g, "") === wanted.replace(/\s/g, "")) {
    return "So close! Check the spaces between your words.";
  }

  const wantedLines = wanted.split("\n");
  const shownLines = shown.split("\n");

  if (shownLines.length < wantedLines.length) {
    return "My sign needs " + wantedLines.length + " lines, but I only see " + shownLines.length + ".";
  }
  if (shownLines.length > wantedLines.length) {
    return "Too many lines! My sign only needs " + wantedLines.length + ".";
  }

  // find the first line that's different
  for (let i = 0; i < wantedLines.length; i++) {
    if (shownLines[i].trim() !== wantedLines[i]) {
      const which = wantedLines.length > 1 ? "Line " + (i + 1) + " should say: " : "My sign should say: ";
      return "Not quite. " + which + wantedLines[i];
    }
  }
  return "Not quite. My sign should say:\n" + wanted;
}

// Task done: fill in the dot, and show the button to keep going
function finishStep() {
  document.querySelectorAll(".step-dot")[current].classList.add("done");

  const isLastStep = current === steps.length - 1;
  if (isLastStep) {
    // the whole workshop is done: unlock the next place on the map
    const levelsDone = Number(localStorage.getItem("levelsDone")) || 0;
    localStorage.setItem("levelsDone", Math.max(levelsDone, levelNumber + 1));
    localStorage.removeItem(stepKey);
    nextStepButton.textContent = "Back to the village";
    showOpportunity();
  } else {
    nextStepButton.textContent = "Next step";
  }

  nextStepButton.hidden = false;
  if (!isLastStep || !level.opportunity) {
    nextStepButton.focus();
  }
}

nextStepButton.addEventListener("click", () => {
  if (current < steps.length - 1) {
    current++;
    localStorage.setItem(stepKey, current);
    showStep();
    editor.focus();
  } else {
    leaveWorkshop();
  }
});

// ---------- a real opportunity, shown at the end ----------

// shows the badge you earned and a real program you could join, if this level has one in story.js
function showOpportunity() {
  const opportunity = level.opportunity;
  if (!opportunity) {
    return;
  }

  const card = document.querySelector(".opportunity");

  // the badge for finishing this level (hidden if its picture isn't made yet)
  const badgePic = card.querySelector(".badge-pic");
  badgePic.addEventListener("error", () => {
    badgePic.hidden = true;
  });
  badgePic.src = level.badge.image;
  card.querySelector(".badge-name").textContent = level.badge.name;

  card.querySelector(".opp-kind").textContent = opportunity.kind;
  card.querySelector(".opp-name").textContent = opportunity.name;
  card.querySelector(".opp-text").textContent = opportunity.text;

  const link = card.querySelector(".opp-link");
  link.href = opportunity.link;
  link.textContent = "Visit " + opportunity.name;
  link.setAttribute("aria-label", "Visit " + opportunity.name + " (opens in a new tab)");

  // the shopkeeper's bubble would sit on top of the card, so tuck it away
  rosaSays.hidden = true;

  card.hidden = false;
  link.focus();
}

// after the very last level, go to the festival instead of the map
function leaveWorkshop() {
  const isLastLevel = levelNumber === story.levels.length - 1;
  window.location.href = isLastLevel ? "finale.html" : "village.html";
}

document.querySelector(".opp-close").addEventListener("click", leaveWorkshop);

// Turns Python's error message into a short, kind hint, plus the line the mistake is on
function friendlyError(message, code) {
  // Python says where the mistake is, like: File "<exec>", line 2
  const lineMatches = [...message.matchAll(/File "<exec>", line (\d+)/g)];
  const lineNumber = lineMatches.length > 0 ? lineMatches[lineMatches.length - 1][1] : null;

  let hint = "Something's not quite right. Check your code and try again.";

  // the word Python didn't know, like 'Hi' or 'Print'
  const unknown = message.match(/name '(.+?)' is not defined/);

  if (unknown && unknown[1].toLowerCase() === "print") {
    hint = "print is all small letters: print, not " + unknown[1] + ".";
  } else if (message.includes("Did you mean: 'print'")) {
    hint = "Check the spelling. Did you mean print?";
  } else if (unknown && levelNumber > 0) {
    // from the flower shop on, kids know variables, so it could be either
    hint = "Python doesn't know " + unknown[1] + ". If it's words, put them in quotes. If it's a variable, put something in it first with =.";
  } else if (unknown) {
    hint = "Python doesn't know " + unknown[1] + ". If those are words to show, put them in quotes: \"" + unknown[1] + "\".";
  } else if (message.includes("division by zero")) {
    hint = "You can't share things between 0! Check the number after / or //.";
  } else if (message.includes("index out of range")) {
    hint = "That spot in the list is empty! A list with 3 things uses spots 0, 1 and 2.";
  } else if (message.includes("has no attribute")) {
    hint = "Lists use .append() to add something, like shelf.append(\"Cats\").";
  } else if (message.includes("expected an indented block")) {
    hint = "The line after a : needs 4 spaces at the start. Click there and press Tab.";
  } else if (message.includes("unexpected indent") || message.includes("unindent does not match")) {
    hint = "The spaces at the start of a line don't line up. Lines only move right after a line ending in :";
  } else if (message.includes("expected ':'")) {
    hint = "Lines that start with if, else, for or def need a colon : at the end.";
  } else if (/meant ['"]==['"]/i.test(message)) {
    hint = "To check if two things are the same, use two equals signs: ==";
  } else if (/\d\s*x\s*\d/.test(code)) {
    hint = "Python uses * for times, not x. Like 6 * 4.";
  } else if (/invalid character '[“”‘’]'/.test(message)) {
    hint = "Those are curly quotes. Use the straight \" key on your keyboard.";
  } else if (message.includes("Perhaps you forgot a comma")) {
    hint = "Something's missing between your words. Words go inside quotes, and a comma goes between words and numbers.";
  } else if (message.includes("not subscriptable")) {
    hint = "print uses round brackets ( ), not square ones [ ].";
  } else if (message.includes("unmatched ')'")) {
    hint = "There's an extra ) in your code. Take one away.";
  } else if (message.includes("can only concatenate str") || message.includes("for +: 'int' and 'str'")) {
    hint = "You can't + words and numbers. Use a comma instead, or put the number in quotes too.";
  } else if (message.includes("unsupported operand")) {
    hint = "Words can only be joined with +.";
  } else if (message.includes("was never closed")) {
    hint = "You opened a bracket ( but never closed it. Add a ) at the end.";
  } else if (message.includes("unterminated string")) {
    hint = "Your words need a closing quote \" at the end.";
  } else if (message.includes("Missing parentheses")) {
    hint = "print needs brackets around the words, like print(\"Hi\").";
  } else if (message.includes("IndentationError")) {
    hint = "There's an extra space at the start of a line. Move it all the way to the left.";
  } else if (/\)\s*print/.test(code)) {
    hint = "Each print() needs its own line. Press Enter before the next print.";
  } else if (message.includes("SyntaxError")) {
    hint = "Something's missing. Check your quotes \" \" and brackets ( ).";
  }

  return { lineNumber, hint };
}

runButton.addEventListener("click", runCode);

// Ctrl + Enter runs the code too, so keyboard users don't have to leave the chalkboard.
// Tab adds 4 spaces 
// To leave the board with the keyboard, press Escape first, then Tab.
let leavingBoard = false;

editor.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "Enter" && python) {
    runCode();
  } else if (event.key === "Escape") {
    leavingBoard = true;
  } else if (event.key === "Tab" && !event.shiftKey && !leavingBoard) {
    event.preventDefault();
    const start = editor.selectionStart;
    editor.setRangeText("    ", start, editor.selectionEnd, "end");
  } else {
    leavingBoard = false;
  }
});

// "Try it" copies the example onto the chalkboard
document.querySelector(".try-it").addEventListener("click", () => {
  editor.value = example.textContent;
  editor.focus();
});

document.querySelector(".back-to-map").addEventListener("click", () => {
  window.location.href = "village.html";
});