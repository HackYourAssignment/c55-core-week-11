import dotenv from "dotenv";
import OpenAI from "openai";
import promptSync from "prompt-sync";
import { fileURLToPath } from "url";
import runQuiz, { buildPrompt } from "./quiz.js";
import chalk from "chalk";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const input = promptSync({ sigint: true });
const openai = new OpenAI({
	baseURL: "https://models.github.ai/inference/",
	apiKey: process.env.GITHUB_API_KEY,
});
console.log(chalk.blue("🌍 Quiz started!\n"));
const topic = input("Choose a quiz topic (default: games): ") || "games";
await runQuiz({ openai, input, promptText: buildPrompt(topic) });
