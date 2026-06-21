import readlineSync from "readline-sync";
import chalk from "chalk";
import dotenv from "dotenv";
import { getResponseWithFallback } from "./utils/fallback.js";

dotenv.config();

let currentModel = "groq";

console.log(chalk.green("🤖 Terminal AI Chatbot Started"));
console.log(chalk.yellow("Commands: /groq  /gemini  /help  /clear  /exit"));
console.log(chalk.cyan(`Current model: ${currentModel}`));

while (true) {
  const userInput = readlineSync.question(chalk.blue("\nYou: "));

  // 1) Empty input check
  if (!userInput.trim()) {
    console.log(chalk.red("Please enter a message."));
    continue;
  }

  // 2) Exit command
  if (userInput === "/exit") {
    console.log(chalk.green("Exiting chatbot..."));
    break;
  }

  // 3) Switch to Groq
  if (userInput === "/groq") {
    currentModel = "groq";
    console.log(chalk.yellow("Using Groq Model"));
    continue;
  }

  // 4) Switch to Gemini
  if (userInput === "/gemini") {
    currentModel = "gemini";
    console.log(chalk.yellow("Using Gemini Model"));
    continue;
  }

  // 5) Help command
  if (userInput === "/help") {
    console.log(chalk.magenta(`
Available Commands:
  /groq    -> Switch to Groq
  /gemini  -> Switch to Gemini
  /help    -> Show commands
  /clear   -> Clear terminal
  /exit    -> Exit chatbot
    `));
    continue;
  }

  // 6) Clear command
  if (userInput === "/clear") {
    console.clear();
    console.log(chalk.green("Screen cleared."));
    continue;
  }

  // 7) Send prompt to selected model with fallback
  try {
    console.log(chalk.gray(`Using ${currentModel}...`));

    const result = await getResponseWithFallback(userInput, currentModel);
    if (result.model === "gemini") {
        console.log(chalk.green(`\nGEMINI: ${result.answer}`));
    }
    else if (currentModel === "gemini" && result.model === "groq") {
    console.log(chalk.green(`\nGROQ: ${result.answer}`));
    }
    else {
    console.log(chalk.green("\n[Groq stream completed]"));
    }

  } catch (error) {
    console.log(chalk.red("\nError:", error.message));
  }
}