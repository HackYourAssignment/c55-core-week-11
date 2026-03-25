import readline from 'readline/promises';
import chalk from 'chalk';

const USE_MOCK = process.env.USE_MOCK === 'true';
const TOKEN = process.env.GITHUB_TOKEN;
const TOTAL_QUESTIONS = 10;

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
});

async function getQuestions() {
	if (USE_MOCK || !TOKEN) {
		return [
			{
				question: 'What is the capital of France?',
				options: ['London', 'Berlin', 'Paris', 'Madrid'],
				correctAnswer: 3,
			},
			{
				question: 'Which planet is the Red Planet?',
				options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
				correctAnswer: 2,
			},
			{
				question: 'What is the largest ocean?',
				options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
				correctAnswer: 4,
			},
			{
				question: 'Which country has the Great Wall?',
				options: ['Japan', 'India', 'China', 'Thailand'],
				correctAnswer: 3,
			},
			{
				question: 'Capital of Japan?',
				options: ['Kyoto', 'Tokyo', 'Osaka', 'Hiroshima'],
				correctAnswer: 2,
			},
			{
				question: 'Longest river in the world?',
				options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
				correctAnswer: 2,
			},
			{
				question: 'How many continents?',
				options: ['5', '6', '7', '8'],
				correctAnswer: 3,
			},
			{
				question: 'Capital of Australia?',
				options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
				correctAnswer: 3,
			},
			{
				question: 'Smallest country?',
				options: ['Monaco', 'Liechtenstein', 'Vatican City', 'San Marino'],
				correctAnswer: 3,
			},
			{
				question: 'Capital of Brazil?',
				options: ['Rio', 'Brasília', 'Salvador', 'São Paulo'],
				correctAnswer: 2,
			},
		];
	}

	const prompt = `Generate exactly ${TOTAL_QUESTIONS} geography questions as JSON:
{
	"questions": [
		{
			"question": "Question text?",
			"options": ["opt1", "opt2", "opt3", "opt4"],
			"correctAnswer": 1
		}
	]
}`;

	try {
		const res = await fetch('https://models.inference.ai.azure.com/chat/completions', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
			body: JSON.stringify({
				model: 'gpt-4o-mini',
				messages: [{ role: 'user', content: prompt }],
				max_tokens: 1500,
			}),
		});

		if (!res.ok) {
			throw new Error(`HTTP ${res.status}`);
		}

		const data = await res.json();
		const content = data.choices[0].message.content;
		const jsonMatch = content.match(/\{[\s\S]*\}/);
		if (!jsonMatch) {
			throw new Error('Invalid LLM response format');
		}

		const parsedQuestions = JSON.parse(jsonMatch[0]).questions;
		if (!Array.isArray(parsedQuestions) || parsedQuestions.length < TOTAL_QUESTIONS) {
			throw new Error(`LLM must return at least ${TOTAL_QUESTIONS} questions`);
		}

		return parsedQuestions.slice(0, TOTAL_QUESTIONS);
	} catch (error) {
		console.error('Error:', error.message);
		process.exit(1);
	}
}

(async () => {
	try {
		console.log(chalk.yellow('\n=== QUIZ GAME ===\n'));
        console.log(chalk.red('Welcome to the Quiz Game!'));
        console.log(chalk.blue('Answer 10 questions by typing the number of your choice (1-4).\n'));
		if (!USE_MOCK && !TOKEN) {
			console.log(chalk.yellow('No token found, using mock questions.\n'));
		}

		const quizQuestions = await getQuestions();
		let score = 0;

		for (let index = 0; index < TOTAL_QUESTIONS; index++) {
			console.log(`Question ${index + 1}/${TOTAL_QUESTIONS}: ${quizQuestions[index].question}`);
			quizQuestions[index].options.forEach((option, optionIndex) =>
				console.log(`  ${optionIndex + 1}. ${option}`),
			);

			let answer;
			while (!['1', '2', '3', '4'].includes(answer)) {
				answer = await rl.question('Answer (1-4): ');
			}

			const isCorrect = parseInt(answer) === quizQuestions[index].correctAnswer;
			if (isCorrect) {
				score++;
				console.log(chalk.green('✓ Correct! (+1 point)\n'));
			} else {
				const correctNumber = quizQuestions[index].correctAnswer;
				const correctText = quizQuestions[index].options[correctNumber - 1];
				console.log(chalk.red(`✗ Wrong! Correct answer: ${correctNumber}. ${correctText} (+0 points)\n`));
			}
		}

		console.log(`\nFinal Score: ${score}/${TOTAL_QUESTIONS}\n`);
	} finally {
		rl.close();
	}
})();
