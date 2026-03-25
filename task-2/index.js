// Write your code here. You may create as many files as you like.
import 'dotenv/config';
import chalk from 'chalk';
import { QuizGame } from './QuizGame.js';
import { fetchQuizQuestions } from './app.js';

async function main() {
  try {
    console.log(chalk.gray('🤖 Generating your quiz...'));

    const questions = await fetchQuizQuestions('Capital Cities of the World');

    const game = new QuizGame(questions);
    game.start();
  } catch (err) {
    console.error(chalk.red('\n💥 Error:'), err.message);
    console.log(chalk.yellow('Tip: Ensure your API Key is valid and has credits!'));
  }
}

main();
