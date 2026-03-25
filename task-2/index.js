import chalk from "chalk";
import OpenAI from "openai";
import readlineSync from "readline-sync";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference/",
  apiKey: process.env.OPENAI_API_KEY,
});

const quizTopics = [
  "Geography",
  "The Netherlands and Dutch culture",
  "Java Script",
  "Communication skills",
  "Random",
];

const difficultyLevels = ["easy", "medium", "hard"];

function generatePrompt(topic, difficultyLevel) {
  return `
Generate 10 multiple-choice quiz questions about ${topic}. Difficulty level of questions: ${difficultyLevel}.
Return ONLY valid JSON in this exact format:

{
  "questions": [
    {
      "question": "string", 
      "answers": ["A", "B", "C", "D"],
      "correct": 2
    }
  ]
}

Rules:
- Exactly 4 answers per question
- Answers MUST NOT contain numbering, letters, labels, or formatting.
  Examples of forbidden formats: "1. Paris", "A) Paris", "B: Madrid".
  Correct format: "Paris".
- "correct" must be an integer 1–4.
- Do NOT include explanations.
- Do NOT add comments, markdown, or prose.
`;
}

async function getQuestions(topic, difficultyLevel) {
  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        { role: "user", content: generatePrompt(topic, difficultyLevel) },
      ],
      temperature: 0.7,
    });

    const json = JSON.parse(response.choices[0].message.content);
    return json.questions;
  } catch (error) {
    throw new Error(`Error: ${error.message}`);
  }
}

function chooseFromList(title, list) {
  console.log(chalk.yellow(`\n${title}`));

  list.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item}`);
  });

  let choice;
  while (true) {
    choice = readlineSync.question("\nChoose a number: ");
    const num = parseInt(choice);

    if (num >= 1 && num <= list.length) {
      return list[num - 1];
    }

    console.log(chalk.red("Invalid choice. Try again."));
  }
}

function getHint(questionObj) {
  const correctIndex = questionObj.correct - 1;

  const wrongIndexes = [0, 1, 2, 3].filter((i) => i !== correctIndex);

  const removed = wrongIndexes.sort(() => Math.random() - 0.5).slice(0, 2);

  const remaining = [
    correctIndex,
    ...wrongIndexes.filter((i) => !removed.includes(i)),
  ];

  return remaining.sort();
}

async function startQuiz() {
  console.log(chalk.cyan("\n🎮 Welcome to the AI Quiz Game!\n"));

  const topic = chooseFromList("Pick a topic:", quizTopics);

  const difficultyLevel = chooseFromList(
    "Pick difficulty level:",
    difficultyLevels,
  );

  console.log(
    chalk.green(
      `\nGenerating ${difficultyLevel} difficulty level questions about ${topic}...\n`,
    ),
  );

  const questions = await getQuestions(topic, difficultyLevel);
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];

    console.log(chalk.bold(`\nQuestion ${i + 1}: ${q.question}`));

    q.answers.forEach((answer, index) => {
      console.log(`  ${index + 1}. ${answer}`);
    });

    console.log(chalk.gray("\nType 1–4 to answer, or 'h' for a hint"));

    let answer = readlineSync.question("\nYour choice: ");

    if (answer.toLowerCase() === "h") {
      const remainingIndexes = getHint(q);

      console.log(chalk.blue("\nHint! Remaining options:"));
      remainingIndexes.forEach((i) => {
        console.log(`  ${i + 1}. ${q.answers[i]}`);
      });

      answer = readlineSync.question("\nYour answer (1–4): ");
    }

    if (parseInt(answer) === q.correct) {
      console.log(chalk.green("✔ Correct! +1 point"));
      score++;
    } else {
      console.log(
        chalk.red(
          `✘ Wrong! Correct answer: ${q.correct}. ${q.answers[q.correct - 1]}`,
        ),
      );
    }
  }

  console.log(
    chalk.magentaBright(`\n🏁 Quiz finished! Your final score: ${score}/10\n`),
  );
}

startQuiz();
