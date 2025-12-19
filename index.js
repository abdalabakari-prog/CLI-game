// index.js
// CLI Trivia Game using Node.js

const readline = require("readline");

// Questions array (objects with question, options, and correct answer)
const questions = [
  {
    question: "What is the capital of France?",
    options: ["1) Berlin", "2) Madrid", "3) Paris", "4) Rome"],
    answer: 3
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["1) Earth", "2) Mars", "3) Jupiter", "4) Venus"],
    answer: 2
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["1) Charles Dickens", "2) William Shakespeare", "3) Mark Twain", "4) Jane Austen"],
    answer: 2
  }
];

// Game state
let score = 0;
let currentQuestion = 0;
let timer;

// Setup CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to start the game
function startGame() {
  console.log("🎉 Welcome to the Trivia Game!");
  console.log("You have 10 seconds to answer each question.\n");
  askQuestion();
}

// Function to ask a question
function askQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];
  console.log(`Q${currentQuestion + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(opt));

  // Start timer (10 seconds per question)
  let timeLeft = 10;
  process.stdout.write(`⏳ Time left: ${timeLeft}s\r`);
  timer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`⏳ Time left: ${timeLeft}s\r`);
    if (timeLeft === 0) {
      clearInterval(timer);
      console.log("\n⏰ Time's up!");
      currentQuestion++;
      askQuestion();
    }
  }, 1000);

  rl.question("\nYour answer (enter number): ", (userInput) => {
    clearInterval(timer);
    checkAnswer(parseInt(userInput));
  });
}

// Function to check the answer
function checkAnswer(userAnswer) {
  const q = questions[currentQuestion];
  if (userAnswer === q.answer) {
    console.log("✅ Correct!\n");
    score++;
  } else {
    console.log(`❌ Incorrect! The correct answer was option ${q.answer}.\n`);
  }
  currentQuestion++;
  askQuestion();
}

// Function to end the game
function endGame() {
  console.log("\n🎮 Game Over!");
  console.log(`Your final score: ${score}/${questions.length}`);
  rl.close();
}

// Start the game
startGame();
