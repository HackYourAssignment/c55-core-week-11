import dotenv from "dotenv";
import OpenAI from "openai";
import promptSync from "prompt-sync";
import { fileURLToPath } from "url";
import runQuiz, { prompt } from "./quiz.js";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const input = promptSync({ sigint: true });
const openai = new OpenAI({
	baseURL: "https://models.github.ai/inference/",
	apiKey: process.env.GITHUB_API_KEY,
});

await runQuiz({ openai, input, promptText: prompt });
