import OpenAI from "openai";
import chalk from "chalk";
import dotenv from "dotenv";
dotenv.config();
import promptSync from "prompt-sync";
const prompt = promptSync();

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference/",
  apiKey: process.env.GITHUB_TOKEN,
  //apiKey: process.env.OPENAI_API_KEY,
});

let countScore = 0;
// Here I was trying to understand how it works without Ai.
/*const question1 = {
  text: "What is the largest planet in our solar system?",
  answers: ["Earth", "Jupiter", "Mars", "Saturn"],
  correct: 2,
};
const question2 = {
  text: "Who wrote the play Romeo and Juliet?",
  answers: [
    "William Shakespeare",
    "Charles Dickens",
    "Jane Austen",
    "Mark Twain",
  ],
  correct: 1,
};

const question3 = {
  text: "What is the chemical symbol for gold?",
  answers: ["Au", "Ag", "Go", "Ga"],
  correct: 1,
};

const question4 = {
  text: "What is the capital of Japan?",
  answers: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
  correct: 3,
};
const question5 = {
  text: "Which organ in the human body produces insulin?",
  answers: ["Liver", "Pancreas", "Kidney", "Heart"],
  correct: 2,
};
const question6 = {
  text: "What is the hardest natural substance on Earth?",
  answers: ["Diamond", "Quartz", "Iron", "Topaz"],
  correct: 1,
};

const question7 = {
  text: "Who painted the Mona Lisa?",
  answers: [
    "Vincent van Gogh",
    "Leonardo da Vinci",
    "Pablo Picasso",
    "Michelangelo",
  ],
  correct: 2,
};
const question8 = {
  text: "What gas do plants absorb from the atmosphere during photosynthesis?",
  answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
  correct: 2,
};
const question9 = {
  text: "How many continents are there on Earth?",
  answers: ["5", "6", "7", "8"],
  correct: 3,
};

const question10 = {
  text: "Which element is most abundant in the Earth’s crust?",
  answers: ["Oxygen", "Silicon", "Aluminum", "Iron"],
  correct: 1,
};*/
/*const questions = [
  question1,
  question2,
  question3,
  question4,
  question5,
  question6,
  question7,
  question8,
  question9,
  question10,
];*/
const topic = prompt("Choose a topic (e.g. sports, science): ");
const response = await openai.chat.completions.create({
  model: "openai/gpt-4o-mini",
  messages: [
    {
      role: "user",
      content: `Generate 10 quiz questions about ${topic}.

Difficulty:
- Questions 1–3: easy
- Questions 4–7: medium
- Questions 8–10: hard

Return ONLY valid JSON (no text, no explanation).

Format:
[
  {
    "text": "Question here",
    "answers": ["A", "B", "C", "D"],
    "correct": 1
  }
]

Rules:
- "answers" must have exactly 4 items
- "correct" must be a number from 1 to 4
- Do not include numbering like "1." inside answers
`,
    },
  ],
});

const responseContent = response.choices[0].message.content;
const questions = JSON.parse(responseContent);
questions.forEach((question) => {
  console.log(question.text);
  question.answers.forEach((answer, index) => {
    console.log(index + 1 + ". " + answer);
  });
  let userAnswer = prompt("Your answer: ");
  userAnswer = Number(userAnswer);
  while (userAnswer < 1 || userAnswer > 4 || isNaN(userAnswer)) {
    userAnswer = Number(prompt("Please enter a number between 1 and 4: "));
  }
  if (userAnswer === question.correct) {
    countScore += 1;
    console.log(chalk.green("Well Done!"));
  } else {
    //countScore -= 1;
    console.log(
      chalk.red(
        `Wrong Answer. Correct answer is: ${question.correct}`,
      ),
    );
  }
  console.log("\n");
});
console.log(chalk.yellow("Your score: " + countScore + "/10"));
