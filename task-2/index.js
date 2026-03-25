import "dotenv/config";
import OpenAI from "openai";
import promptSync from "prompt-sync";
import chalk from "chalk";

const input = promptSync({ sigint: true });

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference/",
  apiKey: process.env.GITHUB_TOKEN,
});

async function startQuiz() {
  const prompt = `Generate 10 questions about world capitals. 
  Return ONLY a JSON array. Each object: 
  {"q": "string", "options": ["choice1", "choice2", "choice3", "choice4"], "correctIndex": number}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const content = response.choices[0].message.content
      .replace(/```json|```/g, "")
      .trim();
    const questions = JSON.parse(content);

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
      const currentQ = questions[i];
      console.log(`\nQuestion ${i + 1}: ${currentQ.q}`);

      currentQ.options.forEach((opt, index) => {
        console.log(`${index + 1}) ${opt}`);
      });

      const userChoice = input(
        "Enter your answer (1-4 or 'q' to quit): ",
      ).trim();
      const correctNum = currentQ.correctIndex + 1;

      if (userChoice === "q") {
        console.log("quitting quiz...");
        break;
      }

      if (!userChoice) {
        console.log(chalk.gray("Invalid entry!! skipping question..."));
        continue;
      }

      if (parseInt(userChoice) === correctNum) {
        console.log(chalk.green("CORRECT! +1 point"));
        score++;
      } else {
        console.log(
          chalk.red(
            `WRONG. The correct answer was ${correctNum}: ${currentQ.options[currentQ.correctIndex]}`,
          ),
        );
      }
    }

    console.log(
      chalk.bold(`QUIZ OVER! Final Score: ${score} / ${questions.length}`),
    );
  } catch (err) {
    console.error(chalk.yellow("Error running quiz:"), err.message);
  }
}

startQuiz();
