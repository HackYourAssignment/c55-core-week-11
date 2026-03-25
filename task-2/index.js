import 'dotenv/config';
import prompt from 'prompt-sync';
import chalk from 'chalk';

const promptSync = prompt();

// Use fetch (built-in) instead of openai package
async function generateQuestions(topic, apiKey) {
  if (!apiKey) {
    console.log(chalk.red('No API key provided. Please set GITHUB_TOKEN in .env'));
    process.exit(1);
  }

  const promptText = 'Generate 10 multiple choice quiz questions about ' + topic + '. Return ONLY a valid JSON array with this format: [{"question": "Question text", "options": ["A", "B", "C", "D"], "correct": 1}] correct is 1-4. Do not include any code blocks or extra text.';

  const response = await fetch('https://models.inference.ai.azure.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: promptText }],
      temperature: 0.7
    })
  });

  const data = await response.json();
  let content = data.choices[0].message.content; // Get the content from the response

  // Remove markdown code blocks if present
  content = content.replace(/```json/g, '').replace(/```/g, '');

  const questions = JSON.parse(content);
  return questions;
}

async function runQuiz() {
  console.log(chalk.cyan('Welcome to the AI Quiz Game!'));

  const apiKey = process.env.GITHUB_TOKEN || '';

  console.log('Choose a topic:');
  console.log('1. General Knowledge');
  console.log('2. Science');
  console.log('3. History');
  console.log('4. Geography');

  const topicChoice = promptSync('Enter topic (1-4): ');

  let topic = 'General Knowledge';
  if (topicChoice === '2') topic = 'Science';
  if (topicChoice === '3') topic = 'History';
  if (topicChoice === '4') topic = 'Geography';

  console.log(chalk.yellow('Topic: ' + topic));
  console.log('Generating questions...');

  const questions = await generateQuestions(topic, apiKey);
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    console.log(chalk.cyan('Question ' + (i + 1) + '/' + questions.length));
    console.log(q.question);

    for (let j = 0; j < q.options.length; j++) {
      console.log('  ' + (j + 1) + '. ' + q.options[j]);
    }

    const answer = promptSync('Your answer (1-4): ');
    const chosen = parseInt(answer);

    if (chosen === q.correct) {
      console.log(chalk.green('Correct! +1 point'));
      score = score + 1;
    } else {
      console.log(chalk.red('Wrong! The correct answer was: ' + q.options[q.correct - 1]));
    }

    console.log('Score: ' + score + '/' + (i + 1));
  }

  console.log(chalk.cyan('Quiz Complete!'));
  console.log(chalk.yellow('Final Score: ' + score + '/' + questions.length));

  if (score >= 8) {
    console.log(chalk.green('Excellent!'));
  } else if (score >= 5) {
    console.log(chalk.yellow('Good job!'));
  } else {
    console.log(chalk.red('Keep practicing!'));
  }
}

runQuiz();
