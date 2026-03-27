import promptSync from "prompt-sync";

const prompt = promptSync();

export const userAnswer = () => Number((prompt("Your answer (1-4): ") || "").trim());

export const isValidAnswer = (userAnswer) =>
  userAnswer >= 1 && userAnswer <= 4 && Number.isInteger(userAnswer);