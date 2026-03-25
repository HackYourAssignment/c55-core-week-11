// Write your code here. You may create as many files as you like. 
import chalk from 'chalk';
import readlineSync from 'readline-sync';

// 📝 Quiz questions (fake JSON for testing, can replace with API later)
const questions = [
  {
    question: "What is the largest planet in our solar system?",
    answers: ["Earth", "Mars", "Jupiter", "Saturn"],
    correct: 3
  },
  {
    question: "What is the capital of France?",
    answers: ["Paris", "Rome", "Madrid", "Berlin"],
    correct: 1
  },
  {
    question: "Which chemical element has the symbol O?",
    answers: ["Gold", "Oxygen", "Iron", "Hydrogen"],
    correct: 2
  },
  {
    question: "Who wrote the novel '1984'?",
    answers: ["George Orwell", "Tolstoy", "Shakespeare", "Mark Twain"],
    correct: 1
  },
  {
    question: "What is the fastest land animal?",
    answers: ["Cheetah", "Lion", "Gazelle", "Kangaroo"],
    correct: 1
  },
  {
    question: "Which is the largest ocean on Earth?",
    answers: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
    correct: 2
  },
  {
    question: "Which country uses the Euro as its currency?",
    answers: ["United Kingdom", "Sweden", "Spain", "Switzerland"],
    correct: 3
  },
  {
    question: "Which organ pumps blood throughout the body?",
    answers: ["Liver", "Lungs", "Heart", "Stomach"],
    correct: 3
  },
  {
    question: "Which animal is known as the 'King of the Jungle'?",
    answers: ["Tiger", "Lion", "Elephant", "Leopard"],
    correct: 2
  },
  {
    question: "What is the fastest type of light?",
    answers: ["X-rays", "Visible light", "Laser", "Light itself"],
    correct: 4
  }
];

// 🟢 Start the game
console.log(chalk.blue("Welcome to the Quiz Game!"));
console.log("Answer 10 questions by typing the number of your choice (1-4).");

let score = 0;

for (let i = 0; i < questions.length; i++) {
  const q = questions[i];
  console.log(`\nQuestion ${i + 1}: ${q.question}`);
  q.answers.forEach((ans, index) => {
    console.log(`${index + 1}. ${ans}`);
  });

  let answer;
  while (true) {
    answer = readlineSync.question("Your answer (1-4): ");
    if (["1","2","3","4"].includes(answer)) break;
    console.log(chalk.yellow("Please enter a number from 1 to 4."));
  }

  if (parseInt(answer) === q.correct) {
    console.log(chalk.green("Correct!"));
    score++;
  } else {
    console.log(chalk.red(`Wrong! The correct answer is: ${q.answers[q.correct - 1]}`));
  }
}

// 🟢 End of game
console.log(chalk.blue(`\nGame Over! Your final score: ${score}/${questions.length}`));