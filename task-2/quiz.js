import chalk from "chalk";

export const prompt = `Generate exactly 10 multiple choice questions about games.
Return only valid JSON (no markdown, no extra text).
Return exactly this schema: {"questions":[{"question":"string","answers":["a","b","c","d"],"correct":1}]}.
"questions" must contain exactly 10 items.
Each answers array must contain exactly 4 non-empty strings in random order.
"correct" must be an integer 1-4 and must match the correct option after randomization.
If any item is invalid, regenerate the full response until valid.`;

export async function runQuiz({ openai, input, promptText = prompt }) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: promptText }],
  });

  const data = JSON.parse(response.choices[0].message.content);
  const questions = data.questions;
  console.log(chalk.blue("🌍 Quiz started!\n"));

  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    const currentQuestion = questions[i];
    console.log(chalk.blue(`Loading question ${i + 1}...`));
    console.log(chalk.yellow(`Q ${i + 1}/10: ${currentQuestion.question}`));
    currentQuestion.answers.forEach((option, index) =>
      console.log(`${index + 1}. ${option}`),
    );

    let answer;
    while (true) {
      answer = input("Answer (1-4): ");
      if (answer === null) {
        console.log(chalk.red("\nQuiz canceled by user."));
        process.exit(0);
      }
      if (["1", "2", "3", "4"].includes(answer)) break;
    }

    if (parseInt(answer) === currentQuestion.correct) {
      console.log(chalk.green("✓ Correct! Well done!\n"));
      score++;
    } else {
      console.log(
        chalk.red(
          `✗ Wrong! Answer: ${currentQuestion.correct}. ${currentQuestion.answers[currentQuestion.correct - 1]}\n`,
        ),
      );
    }
  }

  console.log(chalk.cyan(`QUIZ FINISHED 🏆 Final Score: ${score}/10`));
}

export default runQuiz;
