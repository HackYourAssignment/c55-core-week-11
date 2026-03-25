import chalk from 'chalk';
import readline from 'readline-sync';

export class QuizGame {
  constructor(questions) {
    this.questions = questions;
    this.score = 0;
  }

  start() {
    console.log(chalk.blue.bold('\n--- WORLD CAPITALS QUIZ ---\n'));

    this.questions.forEach((q, i) => {
      console.log(chalk.magenta.bold(`Question ${i + 1}: ${q.question}`));
      q.answers.forEach((ans, index) => console.log(chalk.cyan(`${index + 1}. ${ans}`)));

      const input = readline.questionInt(chalk.yellow('\nYour answer (1-4): '));

      if (input - 1 === q.correctIndex) {
        console.log(chalk.green('✔ Correct!\n'));
        this.score++;
      } else {
        console.log(chalk.red(`✘ Wrong! Correct: ${q.answers[q.correctIndex]}\n`));
      }
    });

    console.log(chalk.yellow.bold(`Final Score: ${this.score}/${this.questions.length}\n`));
  }
}
