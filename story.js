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

      // the shopkeeper teaches the skill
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
      badge: { image: "images/badge-1-bakery.png", name: "First Words" },
      thanks: "My sign looks perfect! Thank you, {name}! Nia at the flower shop needs you next.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free club",
        name: "Girls Who Code Clubs",
        text: "Free coding clubs for girls in grades 3 to 12. They meet after school, on weekends or in the summer.",
        link: "https://girlswhocode.com/programs/clubs-program"
      },

      // the workshop: small lessons, each with a task that gets checked when you press Run.
      // each check can use:
      //   output     - exactly what the sign should show
      //   minLines   - at least this many lines on the sign
      //   codeHas    - things that must be in the code, like "\\n" or "+"
      //   prints     - exactly how many print() the code should use
      // "mistakes" are common wrong answers, each with its own tip from the shopkeeper
      workshop: [
        {
          title: "Saying hello",
          lesson: "print() shows words on the screen. Put your words inside quotes, inside the brackets.",
          example: 'print("Hello!")',
          task: "Print your own name on Rosa's sign.",
          check: { minLines: 1, codeHas: ["print("] },
          mistakes: [
            { codeLacks: "\"", say: "Put your name inside quotes, like print(\"Maya\")." },
            { output: "your name", say: "Ha! Type your real name, not the words \"your name\"." }
          ],
          praise: "Hello to you too! Your name looks lovely on my sign."
        },
        {
          title: "New lines",
          lesson: "Every print() starts on a new line, just like each treat gets its own row on Rosa's menu.",
          example: 'print("Bread")\nprint("Cake")',
          task: "Put Cupcake and Cookie on Rosa's menu, each on its own line.",
          check: { output: "Cupcake\nCookie" },
          mistakes: [
            { codeHas: "\\n", say: "That's a sneaky trick from the next lesson! For now, use two print() lines." },
            { output: "Cupcake Cookie", say: "Both treats are on one line! Give each treat its own print()." },
            { output: "Cookie\nCupcake", say: "Yum, but Cupcake goes first on my menu!" }
          ],
          praise: "Two treats, two lines. Just like my menu board!"
        },
        {
          title: "One print, two lines",
          lesson: "Inside the quotes, \\n means \"start a new line here\". So one print() can make two lines!",
          example: 'print("Bread\\nCake")',
          task: "Use just ONE print() to put Pie and Tart on two lines.",
          check: { output: "Pie\nTart", prints: 1, codeHas: ["\\n"] },
          mistakes: [
            { codeHas: "/n", say: "Careful, it's a backslash: \\n, not /n." },
            { output: "Pie Tart", say: "They're on one line. Put \\n between Pie and Tart, inside the quotes." },
            { output: "Tart\nPie", say: "Yum, but Pie goes first!" }
          ],
          praise: "Wow, one print and two lines! That's a clever trick."
        },
        {
          title: "Words or math?",
          lesson: "With quotes, Python shows the words. Without quotes, Python does the math!",
          example: 'print(2 + 3)',
          task: "Rosa baked 4 loaves, then 6 more. Print the total, and let Python do the math.",
          check: { output: "10", codeHas: ["+"] },
          mistakes: [
            { output: "4 + 6", say: "That printed the words 4 + 6. Take away the quotes so Python does the math!" },
            { output: "4+6", say: "That printed the words 4+6. Take away the quotes so Python does the math!" },
            { output: "10", codeLacks: "+", say: "That's the right answer, but let Python do the adding with a +!" },
            { output: "46", say: "Oops, that glued 4 and 6 together! Take away the quotes so they're numbers." }
          ],
          praise: "10 loaves! You let Python do the counting."
        },
        {
          title: "Commas",
          lesson: "A comma lets you print words and numbers together. Python adds a space between them for you.",
          example: 'print("Muffins:", 8)',
          task: "Print Cookies: 12 using a comma.",
          check: { output: "Cookies: 12", codeHas: [","] },
          mistakes: [
            { output: "Cookies: 12", codeLacks: ",", say: "The sign looks right! But this lesson is about commas, so use one: print(\"Cookies:\", 12)" },
            { output: "Cookies:  12", say: "Two spaces! The comma already adds a space, so take the extra one out." }
          ],
          praise: "Perfect, now everyone knows how many cookies I have!"
        },
        {
          title: "Joining words",
          lesson: "A + joins words together, but it doesn't add a space. You have to put the space in yourself!",
          example: 'print("Choco" + "late")',
          task: "Use + to join \"Fresh\" and \"Bread\" so the sign says Fresh Bread, with a space.",
          check: { output: "Fresh Bread", codeHas: ["+"] },
          mistakes: [
            { output: "FreshBread", say: "Almost! + doesn't add a space. Put a space inside one of the quotes." },
            { output: "Fresh Bread", codeLacks: "+", say: "The sign looks right! But use + to join \"Fresh\" and \"Bread\"." }
          ],
          praise: "Fresh Bread, with the space and everything. Nice!"
        },
        {
          title: "Rosa's festival sign",
          lesson: "Use everything you learned to get Rosa's sign ready!",
          example: 'print("Hot Cocoa!")\nprint("Muffins:", 8)',
          task: "Make the sign say:\nRosa's Bakery\nFresh Bread!\nCookies: 12",
          check: { output: "Rosa's Bakery\nFresh Bread!\nCookies: 12" },
          praise: "My festival sign is perfect! Thank you so much, {name}!"
        }
      ]

    }
  ]
};