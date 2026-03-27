import "dotenv/config";
import { OpenAI } from "openai/client.js";
import promptSync from "prompt-sync";
import chalk from "chalk";
import { BASE_PROMPT } from "./basePrompt.js";
import {userAnswer, isValidAnswer} from "./utils.js"

const prompt = promptSync();

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference/",
  apiKey: process.env.API_KEY,
});

async function app() {
  try {
    console.log("Welcome to the quiz ANCIENT EGYPT! Ready to begin?");
    prompt("Press enter to start the game");

    const score = {
      totalQuestions: 10,
      currentQuestion: 1,
      correctAnswers: 0,
      wrongAnswers: 0,
    };

    while (score.currentQuestion <= score.totalQuestions) {
      console.log(`Loading question ${score.currentQuestion}...`);
      const response = await openai.chat.completions.create({
        model: "openai/gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: BASE_PROMPT }],
      });

      const responseContent = response.choices[0].message.content;
      const result = JSON.parse(responseContent);

      console.log(`
${chalk.blue(result.question)}
${result.answers.map((answer, i) => `${i + 1}. ${answer}`).join("\n")}
`);

      let answer = userAnswer();

      while (true) {
        if (isValidAnswer(answer)) {
          break;
        } else {
          console.error("Please enter an integer number between 1 and 4: ");
          answer = userAnswer();
        }
      }

      if (result.correct === answer) {
        console.log(chalk.green("Correct! Well done."));
        score.correctAnswers += 1;
      } else {
        console.log(chalk.red(`Wrong! The correct answer was: ${result.correct}`));
        score.wrongAnswers += 1;
      }
      score.currentQuestion += 1;
    }

    console.log(
      chalk.yellow(`Quiz finished! Your final score is ${score.correctAnswers}/${score.totalQuestions}`),
    );
  } catch (error) {
    console.error(error.message);
  }
}
app();