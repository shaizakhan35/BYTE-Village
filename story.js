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

  // Ms. Katherine's words on the festival page, after the last level
  finale: "You did it, {name}! Thanks to your code, every shop is ready and the Bloom Festival can begin!",

  // one entry per place, in the same order as the map
  levels: [
    {
      place: "Bakery",
      keeper: "Rosa",
      keeperImage: "images/keeper-1-baker.png",
      workshopImage: "images/workshop-bakery.png",
      signLabel: "Rosa's menu",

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
    },
    {
      place: "Flower shop",
      keeper: "Nia",
      keeperImage: "images/keeper-2-florist.png",
      workshopImage: "images/workshop-flowers.png",
      signLabel: "Nia's flower board",

      // the shopkeeper explains her problem
      problem: [
        "{name}! Rosa told me you fixed her sign. I need your help too!",
        "My flowers and prices keep changing, and I have to rewrite my whole board every time.",
        "I wish my board could just remember things for me."
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "In Python, a variable is like a labeled flower pot. It keeps something inside.",
        "You give it a name, then use = to put something in it.",
        "Then print the name, and Python shows what's inside:"
      ],
      example: 'flower = "Rose"\nprint(flower)',

      // what you win
      badge: { image: "images/badge-2-flowers.png", name: "Memory Keeper" },
      thanks: "My board remembers everything now! Thank you, {name}! The lantern houses need you next.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free contest",
        name: "Technovation Girls",
        text: "A free tech contest for girls ages 8 to 18. Teams build an app that helps their community.",
        link: "https://technovationchallenge.org/get-involved/students"
      },

      workshop: [
        {
          title: "A flower pot",
          lesson: "A variable keeps something inside, like a flower in a labeled pot. Put it in with =, then print the name.",
          example: 'flower = "Rose"\nprint(flower)',
          task: "Make a variable called flower with \"Tulip\" in it, then print flower.",
          check: { output: "Tulip", codeHas: ["print(flower)"] },
          mistakes: [
            { output: "flower", say: "That printed the word flower! Take away the quotes, so Python looks inside the pot." },
            { output: "Tulip", codeLacks: "print(flower)", say: "The board is right, but print the variable: print(flower)" }
          ],
          praise: "A Tulip! Your pot remembered it."
        },
        {
          title: "A new flower",
          lesson: "You can put something new in the same pot. Python uses the newest one.",
          example: 'flower = "Rose"\nflower = "Lily"\nprint(flower)',
          task: "Put \"Daisy\" in flower, change it to \"Sunflower\", then print flower once.",
          check: { output: "Sunflower", codeHas: ["Daisy", "print(flower)"], prints: 1 },
          mistakes: [
            { output: "Daisy", say: "The pot still has Daisy. Change it to Sunflower before you print!" },
            { output: "Daisy\nSunflower", say: "Only one print, at the very end. Python will show the newest flower." },
            { output: "Sunflower", codeLacks: "Daisy", say: "Start with Daisy in the pot, then change it to Sunflower." }
          ],
          praise: "Sunflower! You changed what was in the pot."
        },
        {
          title: "Numbers in a pot",
          lesson: "Variables can keep numbers too. Numbers don't need quotes.",
          example: 'price = 3\nprint(price)',
          task: "Make a variable called roses with the number 12 in it, then print roses.",
          check: { output: "12", codeHas: ["print(roses)"] },
          mistakes: [
            { output: "roses", say: "That printed the word roses! Take away the quotes so Python looks inside." },
            { output: "12", codeHas: "\"12\"", say: "Almost! Numbers don't need quotes. Write roses = 12" },
            { output: "12", codeLacks: "print(roses)", say: "The board is right, but print the variable: print(roses)" }
          ],
          praise: "12 roses! Now I'll never lose count."
        },
        {
          title: "Adding pots together",
          lesson: "You can do math with variables, just like with numbers.",
          example: 'red = 5\nwhite = 3\nprint(red + white)',
          task: "Make roses = 12 and tulips = 8. Print roses + tulips to see how many flowers Nia has.",
          check: { output: "20", codeHas: ["roses", "tulips", "+"] },
          mistakes: [
            { output: "128", say: "Oops, that glued 12 and 8 together! Take the quotes off the numbers." },
            { output: "rosestulips", say: "That joined the words! Take the quotes off roses and tulips." },
            { output: "20", codeLacks: "roses", say: "That's the right answer, but use your variables: roses + tulips" }
          ],
          praise: "20 flowers! Python did the counting for me."
        },
        {
          title: "Words and pots",
          lesson: "A comma lets you print words and a variable together, with a space between them.",
          example: 'price = 3\nprint("Price:", price)',
          task: "Make tulips = 8. Then print Tulips: 8 using a comma and your variable.",
          check: { output: "Tulips: 8", codeHas: [",", "print("] },
          mistakes: [
            { output: "Tulips: 8", codeLacks: "tulips", say: "The board looks right! But put 8 in a variable called tulips, and print that." },
            { output: "Tulips: tulips", say: "That printed the word tulips! Take the quotes off the variable." },
            { output: "Tulips:  8", say: "Two spaces! The comma already adds one, so take the extra space out." }
          ],
          praise: "Tulips: 8. My board is starting to look great!"
        },
        {
          title: "Joining a name",
          lesson: "A + joins words in a variable with other words. Remember, + doesn't add a space for you!",
          example: 'name = "Nia"\nprint("Hi " + name)',
          task: "Make shop = \"Nia's Flowers\". Then print Welcome to Nia's Flowers using + and shop.",
          check: { output: "Welcome to Nia's Flowers", codeHas: ["+", "shop"] },
          mistakes: [
            { output: "Welcome toNia's Flowers", say: "So close! Put a space after \"Welcome to\", inside the quotes." },
            { output: "Welcome to shop", say: "That printed the word shop! Take the quotes off the variable." },
            { output: "Welcome to Nia's Flowers", codeLacks: "+", say: "The board looks right! But join them with +: \"Welcome to \" + shop" }
          ],
          praise: "Welcome to Nia's Flowers! That's my shop!"
        },
        {
          title: "Festival board",
          lesson: "Use variables to get Nia's board ready for the festival!",
          example: 'lilies = 4\nprint("Lilies:", lilies)',
          task: "Use roses = 12 and tulips = 8 to make the board say:\nNia's Flowers\nRoses: 12\nTulips: 8",
          check: { output: "Nia's Flowers\nRoses: 12\nTulips: 8", codeHas: ["roses", "tulips", ","] },
          mistakes: [
            { output: "Nia's Flowers\nRoses: 12\nTulips: 8", codeLacks: "roses", say: "The board is right! But use your variables roses and tulips with commas." }
          ],
          praise: "My festival board is perfect, and it remembers everything! Thank you, {name}!"
        }
      ]
    },
    {
      place: "Lantern houses",
      keeper: "Mei",
      keeperImage: "images/keeper-3-lantern.png",
      workshopImage: "images/workshop-lanterns.png",
      signLabel: "Mei's lantern count",

      // the shopkeeper explains her problem
      problem: [
        "{name}, you're here! The wind blew half my lanterns away last night.",
        "Now I don't know how many I have, or how to share them between the houses.",
        "Can you help me count them all with Python?"
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "Python is great at math. You already know + for adding.",
        "Use - to take away, * to multiply, and // to share things out evenly.",
        "Like this:"
      ],
      example: 'print(30 - 12)',

      // what you win
      badge: { image: "images/badge-3-lanterns.png", name: "Number Wizard" },
      thanks: "Every house has its lanterns now! Thank you, {name}! Amara at the post office needs you next.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free course",
        name: "Khan Academy",
        text: "A free online course called Intro to Computer Science - Python. You build real projects at your own pace.",
        link: "https://www.khanacademy.org/"
      },

      workshop: [
        {
          title: "Taking away",
          lesson: "Use - to take one number away from another.",
          example: 'print(20 - 5)',
          task: "Mei had 30 lanterns, and the wind blew 12 away. Print how many are left.",
          check: { output: "18", codeHas: ["-"] },
          mistakes: [
            { output: "30 - 12", say: "That printed the words! Take the quotes away so Python does the math." },
            { output: "30-12", say: "That printed the words! Take the quotes away so Python does the math." },
            { output: "42", say: "That added them! Use - to take away." },
            { output: "18", codeLacks: "-", say: "That's the right answer, but let Python work it out with a -!" }
          ],
          praise: "18 lanterns left. Better than none!"
        },
        {
          title: "Times",
          lesson: "Use * to multiply. Python doesn't use x for times.",
          example: 'print(3 * 5)',
          task: "There are 6 houses, and each one needs 4 lanterns. Print how many lanterns that is.",
          check: { output: "24", codeHas: ["*"] },
          mistakes: [
            { output: "6 * 4", say: "That printed the words! Take the quotes away so Python does the math." },
            { output: "10", say: "That added them! Use * to multiply." },
            { output: "24", codeLacks: "*", say: "That's the right answer, but let Python work it out with a *!" }
          ],
          praise: "24 lanterns. That's a lot of glowing!"
        },
        {
          title: "Sharing evenly",
          lesson: "/ divides, but it gives a number like 5.0. Use // to get a whole number instead.",
          example: 'print(12 // 3)',
          task: "Share 20 lanterns between 4 houses. Use // to print how many each house gets.",
          check: { output: "5", codeHas: ["//"] },
          mistakes: [
            { output: "5.0", say: "Right number, but it says 5.0! Use // instead of / for a whole number." },
            { output: "5", codeLacks: "//", say: "That's the right answer, but use // to share them out." },
            { output: "80", say: "That multiplied them! Use // to share them out." }
          ],
          praise: "5 lanterns for every house. Fair and square!"
        },
        {
          title: "Leftovers",
          lesson: "% tells you what's left over after sharing. 7 % 3 is 1, because 7 shared by 3 leaves 1 extra.",
          example: 'print(7 % 3)',
          task: "Share 23 lanterns between 5 houses. Use % to print how many are left over.",
          check: { output: "3", codeHas: ["%"] },
          mistakes: [
            { output: "4", say: "That's how many each house gets! Use % to find the leftovers." },
            { output: "4.6", say: "That divided them! Use % to find the leftovers." },
            { output: "3", codeLacks: "%", say: "That's the right answer, but let Python find it with %." }
          ],
          praise: "3 extra lanterns. I'll hang them by the fountain!"
        },
        {
          title: "Math with variables",
          lesson: "You can do math with variables too, just like at Nia's flower shop.",
          example: 'cakes = 12\nfriends = 4\nprint(cakes // friends)',
          task: "Make lanterns = 30 and houses = 6. Print how many lanterns each house gets.",
          check: { output: "5", codeHas: ["lanterns", "houses", "//"] },
          mistakes: [
            { output: "5.0", say: "Right number, but it says 5.0! Use // for a whole number." },
            { output: "5", codeLacks: "lanterns", say: "That's the right answer, but use your variables: lanterns // houses" },
            { output: "180", say: "That multiplied them! Use // to share them out." }
          ],
          praise: "5 each! Python does my math for me now."
        },
        {
          title: "Brackets first",
          lesson: "Python does * before +. Put brackets ( ) around the part you want done first.",
          example: 'print((2 + 3) * 4)',
          task: "Each of 4 houses gets 3 red and 5 blue lanterns. Use brackets to print how many lanterns in all.",
          check: { output: "32", codeHas: ["(", "*"] },
          mistakes: [
            { output: "23", say: "Python did 5 * 4 first! Put brackets around 3 + 5." },
            { output: "32", codeLacks: "*", say: "That's the right answer, but let Python work it out: (3 + 5) * 4" }
          ],
          praise: "32 lanterns! You know Python's math rules."
        },
        {
          title: "Lantern plan",
          lesson: "Use // and % to make Mei's lantern plan for the festival!",
          example: 'n = 13\nprint("Each:", n // 4)',
          task: "Use lanterns = 45 and houses = 6 to make the sign say:\nEach house: 7\nLeft over: 3",
          check: { output: "Each house: 7\nLeft over: 3", codeHas: ["//", "%"] },
          mistakes: [
            { output: "Each house: 7.5\nLeft over: 3", say: "Use // instead of / so each house gets a whole number." },
            { output: "Each house: 7\nLeft over: 3", codeLacks: "lanterns", say: "The sign is right! But use your variables lanterns and houses." }
          ],
          praise: "My lantern plan is perfect! Thank you so much, {name}!"
        }
      ]
    },
    {
      place: "Post office",
      keeper: "Amara",
      keeperImage: "images/keeper-4-mail.png",
      workshopImage: "images/workshop-post.png",
      signLabel: "Amara's mail board",

      // the shopkeeper explains her problem
      problem: [
        "Hi {name}! The festival invitations are piling up, and I can't sort them fast enough.",
        "Some are big, some are small, and some still need stamps.",
        "I need Python to make choices for me!"
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "In Python, if lets your code make a choice.",
        "If something is true, the lines under it run. Those lines start with 4 spaces.",
        "Press Tab to add the 4 spaces. Like this:"
      ],
      example: 'stamps = 2\nif stamps > 0:\n    print("Ready!")',

      // what you win
      badge: { image: "images/badge-4-post.png", name: "Choice Maker" },
      thanks: "Every letter is sorted! Thank you, {name}! Priya at the library needs you next.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free class",
        name: "CMU CS Academy",
        text: "Free Python classes from Carnegie Mellon University, taught by teachers at school. Ask your teacher about it!",
        link: "https://academy.cs.cmu.edu/"
      },

      workshop: [
        {
          title: "True or false?",
          lesson: "== asks Python \"are these the same?\" It answers True or False.",
          example: 'print(2 + 2 == 4)',
          task: "Ask Python if 3 + 4 is 7. Use == and print the answer.",
          check: { output: "True", codeHas: ["=="] },
          mistakes: [
            { output: "7", say: "That printed the answer. Use == to ask if 3 + 4 is the same as 7." },
            { output: "False", say: "Python says False! Check your numbers: 3 + 4 == 7" }
          ],
          praise: "True! Python can answer questions."
        },
        {
          title: "If",
          lesson: "if runs the lines under it only when something is true. End the if line with :, and press Tab before the next line.",
          example: 'box = 3\nif box > 2:\n    print("Heavy box!")',
          task: "Make letters = 12. If letters > 10, print Busy day!",
          check: { output: "Busy day!", codeHas: ["if", ">"] },
          mistakes: [
            { output: "Busy day!", codeLacks: "if", say: "The board is right! But use if letters > 10: to decide." }
          ],
          praise: "Busy day indeed! Your code made a choice."
        },
        {
          title: "Else",
          lesson: "else runs when the if is NOT true.",
          example: 'rain = 1\nif rain > 0:\n    print("Umbrella")\nelse:\n    print("Hat")',
          task: "Make stamps = 0. If stamps > 0, print Ready to send! Else, print Need a stamp!",
          check: { output: "Need a stamp!", codeHas: ["if", "else"] },
          mistakes: [
            { output: "Ready to send!\nNeed a stamp!", say: "Both printed! Put the second print under else:, with 4 spaces before it." },
            { output: "Ready to send!", say: "stamps is 0, so it should say Need a stamp! Check your > sign." },
            { output: "Need a stamp!", codeLacks: "if", say: "The board is right! But use if and else to decide." }
          ],
          praise: "Need a stamp! Good thing your code checked."
        },
        {
          title: "Checking words",
          lesson: "== works with words too. But capital letters matter: \"Hi\" is not the same as \"hi\".",
          example: 'town = "Home"\nif town == "Home":\n    print("Yay!")',
          task: "Make city = \"Byte Village\". If city == \"Byte Village\", print Deliver here!",
          check: { output: "Deliver here!", codeHas: ["if", "=="] },
          mistakes: [
            { output: "Deliver here!", codeLacks: "if", say: "The board is right! But use if city == \"Byte Village\": to check." }
          ],
          praise: "Delivered! Your code can check words now."
        },
        {
          title: "Big or small",
          lesson: ">= means \"bigger than or the same as\". <= means \"smaller than or the same as\".",
          example: 'age = 9\nif age >= 9:\n    print("You can help!")',
          task: "Make box = 5. If box >= 5, print Big box. Else, print Small box.",
          check: { output: "Big box", codeHas: ["if", "else", ">="] },
          mistakes: [
            { output: "Small box", say: "box is 5, so it should be Big box! Use >= so 5 counts too." },
            { output: "Big box\nSmall box", say: "Both printed! Put Small box under else:, with 4 spaces before it." }
          ],
          praise: "Big box! You got the >= right."
        },
        {
          title: "More choices",
          lesson: "elif means \"else if\". It checks another choice.",
          example: 'cups = 6\nif cups > 10:\n    print("Lots")\nelif cups > 5:\n    print("Some")',
          task: "Make letters = 25. Over 30: Super busy! Over 10: Busy! Else: Quiet day",
          check: { output: "Busy!", codeHas: ["if", "elif", "else"] },
          mistakes: [
            { output: "Super busy!", say: "25 isn't over 30! Check your first if." },
            { output: "Quiet day", say: "25 is over 10, so it should say Busy! Check your elif." },
            { output: "Busy!", codeLacks: "elif", say: "The board is right! But use if, elif and else." }
          ],
          praise: "Busy! Three choices, and your code picked the right one."
        },
        {
          title: "Sort the mail",
          lesson: "Sort Amara's festival parcels!",
          example: 'size = 2\nif size > 5:\n    print("Big")\nelse:\n    print("Small")',
          task: "Make parcel = 8. Over 10: Big parcel. Over 5: Medium parcel. Else: Small parcel. Then print Sorted!",
          check: { output: "Medium parcel\nSorted!", codeHas: ["if", "elif", "else"] },
          mistakes: [
            { output: "Medium parcel", say: "Almost! Print Sorted! at the end, with no spaces before it." },
            { output: "Sorted!", say: "Only Sorted! printed. Check your if, elif and else for parcel = 8." }
          ],
          praise: "Every parcel is sorted for the festival! Thank you, {name}!"
        }
      ]
    },
    {
      place: "Library",
      keeper: "Priya",
      keeperImage: "images/keeper-5-librarian.png",
      workshopImage: "images/workshop-library.png",
      signLabel: "Priya's shelf",

      // the shopkeeper explains her problem
      problem: [
        "Shh, {name}, over here! I'm making a festival book display.",
        "But I have so many books, I keep losing track of them.",
        "Python can keep them all together in a list!"
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "A list keeps many things together, in order, like books on a shelf.",
        "Put square brackets [ ] around them, with commas in between.",
        "Like this:"
      ],
      example: 'books = ["Moon", "Sea"]\nprint(books)',

      // what you win
      badge: { image: "images/badge-5-library.png", name: "Shelf Keeper" },
      thanks: "My display looks wonderful! Thank you, {name}! Grace at the clock tower needs you next.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free tool",
        name: "Code.org Python Lab",
        text: "A free, kid-friendly place to write and run real Python in your browser. Made for students 13 and up.",
        link: "https://code.org/tools/python-lab"
      },

      workshop: [
        {
          title: "A shelf of books",
          lesson: "A list holds many things in order. Square brackets [ ] go around it, with commas between.",
          example: 'books = ["Moon", "Sea"]\nprint(books)',
          task: "Make a list called shelf with \"Owls\", \"Stars\" and \"Rain\". Then print shelf.",
          check: { output: "['Owls', 'Stars', 'Rain']", codeHas: ["["] },
          mistakes: [
            { output: "Owls Stars Rain", say: "Those are separate words. Put them in a list with [ ] and commas." },
            { output: "shelf", say: "That printed the word shelf! Take the quotes off the variable." }
          ],
          praise: "Three books on the shelf. Lovely!"
        },
        {
          title: "The first book",
          lesson: "Each book has a spot number. Python starts counting at 0, so the first book is at [0].",
          example: 'books = ["Moon", "Sea"]\nprint(books[0])',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Print just the first book.",
          check: { output: "Owls", codeHas: ["[0]"] },
          mistakes: [
            { output: "Stars", say: "That's the second book! Python starts counting at 0, so use shelf[0]." },
            { output: "Owls", codeLacks: "[0]", say: "The board is right! But get it from the list with shelf[0]." }
          ],
          praise: "Owls! You found the first book."
        },
        {
          title: "The last book",
          lesson: "The second book is [1] and the third is [2]. Or use [-1] to get the very last one!",
          example: 'pets = ["Cat", "Dog"]\nprint(pets[-1])',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Print the last book.",
          check: { output: "Rain", codeHas: ["shelf["] },
          mistakes: [
            { output: "Stars", say: "That's the middle book! The last one is shelf[2], or shelf[-1]." },
            { output: "Rain", codeLacks: "shelf[", say: "The board is right! But get it from the list with shelf[2]." }
          ],
          praise: "Rain! You can find any book now."
        },
        {
          title: "How many books?",
          lesson: "len() counts how many things are in a list.",
          example: 'books = ["Moon", "Sea"]\nprint(len(books))',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Print how many books are on the shelf.",
          check: { output: "3", codeHas: ["len("] },
          mistakes: [
            { output: "3", codeLacks: "len(", say: "That's right! But let Python count them with len(shelf)." }
          ],
          praise: "3 books. Python counted them for me!"
        },
        {
          title: "Adding a book",
          lesson: ".append() adds something to the end of a list.",
          example: 'books = ["Moon"]\nbooks.append("Sea")\nprint(books)',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Add \"Cats\" to the end, then print shelf.",
          check: { output: "['Owls', 'Stars', 'Rain', 'Cats']", codeHas: [".append("] },
          mistakes: [
            { output: "['Owls', 'Stars', 'Rain', 'Cats']", codeLacks: ".append(", say: "The board is right! But add it with shelf.append(\"Cats\")." },
            { output: "['Owls', 'Stars', 'Rain']", say: "Cats isn't there yet! Use shelf.append(\"Cats\") before you print." }
          ],
          praise: "A new book about cats. The kids will love it!"
        },
        {
          title: "Swapping a book",
          lesson: "You can change a book in its spot with =. shelf[0] = \"Frogs\" swaps the first book.",
          example: 'books = ["Moon", "Sea"]\nbooks[1] = "Sky"\nprint(books)',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Swap Stars for \"Comets\", then print shelf.",
          check: { output: "['Owls', 'Comets', 'Rain']", codeHas: ["shelf["] },
          mistakes: [
            { output: "['Comets', 'Stars', 'Rain']", say: "That swapped the first book! Stars is at shelf[1]." },
            { output: "['Owls', 'Stars', 'Comets']", say: "That swapped the last book! Stars is at shelf[1]." }
          ],
          praise: "Comets! The shelf looks even better."
        },
        {
          title: "Festival display",
          lesson: "Use your list skills to finish Priya's festival display!",
          example: 'books = ["Moon"]\nprint("1st:", books[0])',
          task: "Use shelf = [\"Owls\", \"Stars\", \"Rain\"]. Add \"Cats\", then make the sign say:\nBooks: 4\nFirst: Owls",
          check: { output: "Books: 4\nFirst: Owls", codeHas: [".append(", "len(", "[0]"] },
          mistakes: [
            { output: "Books: 3\nFirst: Owls", say: "Only 3 books! Add Cats with shelf.append(\"Cats\") before you count." }
          ],
          praise: "My festival display is perfect! Thank you, {name}!"
        }
      ]
    },
    {
      place: "Clock tower",
      keeper: "Grace",
      keeperImage: "images/keeper-6-clockmaker.png",
      workshopImage: "images/workshop-clock.png",
      signLabel: "Grace's chime board",

      // the shopkeeper explains her problem
      problem: [
        "{name}! The festival starts at the clock tower, and the bell has to ring and ring.",
        "Writing the same line over and over is making my hand tired!",
        "Python can repeat things for us with a loop."
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "A for loop repeats the lines under it.",
        "range(3) means \"do it 3 times\". The repeated lines start with 4 spaces.",
        "Like this:"
      ],
      example: 'for i in range(3):\n    print("Ding!")',

      // what you win
      badge: { image: "images/badge-6-clock.png", name: "Loop Ringer" },
      thanks: "The bell is ready to ring! Thank you, {name}! Mayor Zara is waiting at the town hall.",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Free camp",
        name: "Kode With Klossy",
        text: "Free two-week coding camps for girls ages 13 to 18, online and in some cities. No coding experience needed.",
        link: "https://www.kodewithklossy.com/camp"
      },

      workshop: [
        {
          title: "Ring the bell",
          lesson: "for i in range(3): repeats the lines under it 3 times. Press Tab before the line you want repeated.",
          example: 'for i in range(3):\n    print("Ding!")',
          task: "Use a for loop to print Dong! 5 times.",
          check: { output: "Dong!\nDong!\nDong!\nDong!\nDong!", codeHas: ["for", "range("], prints: 1 },
          mistakes: [
            { output: "Dong!\nDong!\nDong!\nDong!\nDong!", codeLacks: "for", say: "The board is right! But let a loop do the work: for i in range(5):" }
          ],
          praise: "Dong, dong, dong! The bell sounds great."
        },
        {
          title: "Counting up",
          lesson: "range(1, 4) counts 1, 2, 3. It stops just before the last number!",
          example: 'for i in range(1, 4):\n    print(i)',
          task: "Use a for loop to print the numbers 1 to 5.",
          check: { output: "1\n2\n3\n4\n5", codeHas: ["for", "range("] },
          mistakes: [
            { output: "0\n1\n2\n3\n4", say: "range starts at 0! Use range(1, 6) to start at 1." },
            { output: "1\n2\n3\n4", say: "range stops just before the last number. Use range(1, 6)." }
          ],
          praise: "1 to 5! The clock can count now."
        },
        {
          title: "Loop over a list",
          lesson: "A for loop can go through a list, one thing at a time.",
          example: 'snacks = ["Tea", "Cake"]\nfor snack in snacks:\n    print(snack)',
          task: "Make chimes = [\"Morning\", \"Noon\", \"Night\"]. Use a for loop to print each one.",
          check: { output: "Morning\nNoon\nNight", codeHas: ["for", " in "], prints: 1 },
          mistakes: [
            { output: "['Morning', 'Noon', 'Night']", say: "That printed the whole list at once! Print each one inside the loop." }
          ],
          praise: "Morning, noon and night. The bell knows every chime!"
        },
        {
          title: "Words in a loop",
          lesson: "Inside a loop, you can print words and the loop number together with a comma.",
          example: 'for i in range(1, 3):\n    print("Step", i)',
          task: "Use a for loop to print Hour 1, Hour 2 and Hour 3, each on its own line.",
          check: { output: "Hour 1\nHour 2\nHour 3", codeHas: ["for", ","] },
          mistakes: [
            { output: "Hour i\nHour i\nHour i", say: "That printed the letter i! Take the quotes off i." },
            { output: "Hour 0\nHour 1\nHour 2", say: "range starts at 0! Use range(1, 4)." }
          ],
          praise: "Hour 1, 2, 3. The clock is ticking!"
        },
        {
          title: "Adding up",
          lesson: "A loop can add things up. Start at 0, add each number, then print once at the end, with no spaces before print.",
          example: 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)',
          task: "Use a loop to add up the numbers 1 to 5, then print the total.",
          check: { output: "15", codeHas: ["for", "total"] },
          mistakes: [
            { output: "1\n3\n6\n10\n15", say: "The print is inside the loop! Move print(total) all the way to the left, so it runs once." },
            { output: "10", say: "That added 1 to 4. Use range(1, 6) so 5 is added too." },
            { output: "15", codeLacks: "for", say: "That's right! But let a loop add them up for you." }
          ],
          praise: "15! Your loop did all the adding."
        },
        {
          title: "Loops + if",
          lesson: "An if can go inside a loop. Its lines need 8 spaces: press Tab twice.",
          example: 'for i in range(1, 4):\n    if i == 2:\n        print("Two!")\n    else:\n        print(i)',
          task: "Loop hours 1 to 6. At hour 3, print Tea time! Else, print the hour.",
          check: { output: "1\n2\nTea time!\n4\n5\n6", codeHas: ["for", "if", "else"] },
          mistakes: [
            { output: "1\n2\n3\n4\n5\n6", say: "No tea time yet! Add if hour == 3: inside the loop." }
          ],
          praise: "Tea time! Your loop knows when to stop for tea."
        },
        {
          title: "Festival countdown",
          lesson: "range(3, 0, -1) counts down: 3, 2, 1. The -1 means \"go down by 1\".",
          example: 'for i in range(2, 0, -1):\n    print(i)',
          task: "Use a loop to count down 3, 2, 1. Then print Festival time! once at the end.",
          check: { output: "3\n2\n1\nFestival time!", codeHas: ["for", "range("] },
          mistakes: [
            { output: "3\nFestival time!\n2\nFestival time!\n1\nFestival time!", say: "Festival time! is inside the loop. Move it all the way to the left." },
            { output: "1\n2\n3\nFestival time!", say: "That counts up! Use range(3, 0, -1) to count down." }
          ],
          praise: "3, 2, 1, festival time! Thank you, {name}!"
        }
      ]
    },
    {
      place: "Town hall",
      keeper: "Mayor Zara",
      keeperImage: "images/keeper-end-mayor.png",
      workshopImage: "images/workshop-townhall.png",
      signLabel: "The festival banner",

      // the shopkeeper explains her problem
      problem: [
        "{name}! Everyone in Byte Village is talking about you.",
        "The festival is almost here, but I have to welcome every single guest.",
        "Let's teach Python a new trick that we can use again and again."
      ],

      // the shopkeeper teaches the skill
      lesson: [
        "A function is like a recipe. You write the steps once with def, and give it a name.",
        "Then you use it whenever you want, by writing its name with ( ).",
        "Like this:"
      ],
      example: 'def greet():\n    print("Welcome!")\n\ngreet()',

      // what you win
      badge: { image: "images/badge-7-townhall.png", name: "Festival Hero" },
      thanks: "You helped every shop in Byte Village. The Bloom Festival can begin! Thank you, {name}!",

      // a real program kids can join, shown when the workshop is done
      opportunity: {
        kind: "Award",
        name: "NCWIT Aspirations in Computing",
        text: "An award for girls in grades 9 to 12 who love computing. Keep coding, and you could apply one day!",
        link: "https://aspirations.org/award-programs/apply-for-an-award"
      },

      workshop: [
        {
          title: "A recipe",
          lesson: "def makes a function. The lines under it start with 4 spaces. Then write its name with ( ) to use it.",
          example: 'def greet():\n    print("Welcome!")\n\ngreet()',
          task: "Make a function called cheer that prints Hooray! Then use it once.",
          check: { output: "Hooray!", codeHas: ["def cheer", "cheer()"] },
          mistakes: [
            { output: "Hooray!", codeLacks: "def", say: "The banner is right! But make a function with def cheer(): first." }
          ],
          praise: "Hooray! Your first function works."
        },
        {
          title: "Use it again",
          lesson: "Once you make a function, you can use it as many times as you want.",
          example: 'def greet():\n    print("Welcome!")\n\ngreet()\ngreet()',
          task: "Make your cheer function again, then use it 3 times.",
          check: { output: "Hooray!\nHooray!\nHooray!", codeHas: ["def cheer"], prints: 1 },
          mistakes: [
            { output: "Hooray!", say: "Only one Hooray! Write cheer() 3 times at the end." }
          ],
          praise: "Hooray, hooray, hooray! Write it once, use it lots."
        },
        {
          title: "Ingredients",
          lesson: "A function can take an ingredient inside its ( ). Then it can do something different each time.",
          example: 'def hello(name):\n    print("Hi " + name)\n\nhello("Mei")',
          task: "Make a function welcome(name) that prints Welcome, and the name. Use it for \"Rosa\".",
          check: { output: "Welcome, Rosa", codeHas: ["def welcome("] },
          mistakes: [
            { output: "Welcome,Rosa", say: "So close! Put a space after the comma, inside the quotes: \"Welcome, \"" },
            { output: "Welcome, name", say: "That printed the word name! Take the quotes off name." }
          ],
          praise: "Welcome, Rosa! She's so happy you remembered her."
        },
        {
          title: "Many guests",
          lesson: "Use the same function with a different ingredient each time.",
          example: 'def hello(name):\n    print("Hi " + name)\n\nhello("Mei")\nhello("Grace")',
          task: "Make welcome(name) again, then welcome \"Rosa\" and \"Nia\".",
          check: { output: "Welcome, Rosa\nWelcome, Nia", codeHas: ["def welcome("] },
          mistakes: [
            { output: "Welcome, Rosa", say: "Nia is still waiting! Add welcome(\"Nia\") at the end." }
          ],
          praise: "Rosa and Nia are both welcomed. Look at them smile!"
        },
        {
          title: "Giving back",
          lesson: "return gives an answer back from a function, so you can print it or use it.",
          example: 'def double(n):\n    return n * 2\n\nprint(double(4))',
          task: "Make a function triple(n) that returns n * 3. Print triple(5).",
          check: { output: "15", codeHas: ["return"] },
          mistakes: [
            { output: "None", say: "Your function didn't give anything back! Use return n * 3 inside it." },
            { output: "15\nNone", say: "Use return inside the function, not print." }
          ],
          praise: "15! Your function gave the answer back."
        },
        {
          title: "Loop inside",
          lesson: "A function can have a loop inside. Its lines need 8 spaces: Tab twice.",
          example: 'def clap(n):\n    for i in range(n):\n        print("Clap!")\n\nclap(2)',
          task: "Make ring(times) that prints Ding! that many times. Use ring(3).",
          check: { output: "Ding!\nDing!\nDing!", codeHas: ["def ring(", "for"] },
          mistakes: [
            { output: "Ding!", say: "Only one Ding! Put a for loop inside your function: for i in range(times):" }
          ],
          praise: "Ding, ding, ding! You put a loop inside a function."
        },
        {
          title: "Festival welcome",
          lesson: "A loop can use your function on every name in a list.",
          example: 'def hello(name):\n    print("Hi " + name)\npals = ["Mei", "Grace"]\nfor pal in pals:\n    hello(pal)',
          task: "Make invite(name) that prints name + \", come to the festival!\" Then make friends = [\"Rosa\", \"Nia\", \"Mei\"] and loop over it.",
          check: { output: "Rosa, come to the festival!\nNia, come to the festival!\nMei, come to the festival!", codeHas: ["def invite(", "for"] },
          mistakes: [
            { output: "Rosa, come to the festival!\nNia, come to the festival!\nMei, come to the festival!", codeLacks: "for", say: "The banner is right! But use a for loop to invite everyone." },
            { output: "Rosa, come to the festival\nNia, come to the festival\nMei, come to the festival", say: "So close! Add a ! at the end, inside the quotes: \", come to the festival!\"" }
          ],
          praise: "Everyone is invited! The Bloom Festival can begin. You did it, {name}!"
        }
      ]
    }
  ]
};
