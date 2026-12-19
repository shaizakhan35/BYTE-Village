// All the words in the game live here: who says what, the lessons and the challenges.
// The pages read from this file, so changing the story never means changing the page code.
// {name} gets swapped for the player's nickname.

const story = {

  // Ms. Katherine's welcome, shown once after you press Start
  intro: [
    "Welcome to Byte Village, {name}! I'm Ms. Katherine, the village teacher.",
    "The Bloom Festival is tomorrow, but every shop has a problem, and only code can fix them.",
    "Each shopkeeper will teach you one Python skill. Help all seven, and the festival can begin!",
    "Let's start at the bakery. Rosa has been waiting for you."
  ],

  // one entry per place, in the same order as the map
  levels: [
    {
      place: "Bakery",
      keeper: "Rosa",
      keeperImage: "images/keeper-1-baker.png",

      // the shopkeeper explains her problem
      problem: [
        "Oh, {name}, thank goodness you're here!",
        "My shop sign is completely blank, and the festival is tomorrow.",
        "Can you make it say Fresh Bread!?"
      ],

      // Ms. Katherine teaches the skill
      lesson: [
        "In Python, print() shows words on the screen.",
        "Put your words inside quotes, inside the brackets.",
        "Like this:"
      ],
      example: 'print("Hello!")',

      // one quick question before the code
      quiz: {
        question: "Which line shows the word Hi on the screen?",
        options: ['print(Hi)', 'print("Hi")', 'show("Hi")'],
        answer: 1   // counting from 0, so this is the second option
      },

      // the code challenge
      challenge: "Write one line of code that shows Fresh Bread! on the sign.",
      expectedOutput: "Fresh Bread!",
      hint: 'Use print() with the words in quotes: print("...")',

      // what you win
      badge: { icon: "🥐", name: "First Words" },
      thanks: "My sign looks perfect! Thank you, {name}! Nia at the flower shop needs you next."
    }
  ]
};