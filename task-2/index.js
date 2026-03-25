// Write your code here. You may create as many files as you like.

import OpenAI from "openai";
import "dotenv/config";
import readline from "readline";
import chalk from "chalk";

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference/",
  apiKey: process.env.GITHUB_TOKEN,
});

let score = 0;

function getAnswer(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

async function generateQuestions() {
  const prompt = `Generate 10 quiz questions about animals.
Return ONLY a valid JSON array, no extra text.

Use this exact structure:
[
  {
    "question": "the question here",
    "answers": ["answer1", "answer2", "answer3", "answer4"],
    "correctAnswer": 1
  }
]

Rules:
- Return exactly 10 questions
- Each question must have exactly 4 answers
- correctAnswer must be a number from 1 to 4
- Only one answer is correct`;

  const response = await openai.chat.completions.create({
    model: "openai/gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  const content = response.choices[0].message.content;

  return JSON.parse(content);
}

async function askValidAnswer() {
  while (true) {
    const answer = await getAnswer("Your answer (1-4): ");

    if (["1", "2", "3", "4"].includes(answer)) {
      return Number(answer);
    }

    console.log(chalk.yellow("Please enter 1, 2, 3, or 4."));
  }
}

async function playQuiz() {
  try {
    if (!process.env.GITHUB_TOKEN) {
      console.log(chalk.red("Missing GITHUB_TOKEN in .env file."));
      return;
    }

    console.log(chalk.yellow("Welcome to the Animal Quiz! 🐾"));
    await getAnswer("Press Enter to start...");

    console.log(chalk.blue("\nGenerating questions..."));

    const questions = await generateQuestions();

    for (let i = 0; i < questions.length; i++) {
      const questionData = questions[i];

      console.log(chalk.cyan(`\nQuestion ${i + 1}: ${questionData.question}`));

      questionData.answers.forEach((answer, index) => {
        console.log(`${index + 1}. ${answer}`);
      });

      const userAnswer = await askValidAnswer();

      if (userAnswer === questionData.correctAnswer) {
        console.log(chalk.green("Correct! Well done! 🎉"));
        score++;
      } else {
        const correct = questionData.answers[questionData.correctAnswer - 1];
        console.log(chalk.red(`Wrong! Correct answer: ${correct}`));
      }
    }

    console.log(chalk.yellow(`\nGame over! Your score: ${score}/10 🐾`));
  } catch (error) {
    console.log(chalk.red("Something went wrong."));
    console.log(chalk.red(error.message));
  }
}

playQuiz();



