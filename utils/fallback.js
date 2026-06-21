import { main, GroqStream } from "../services/groq.js";
import { gemini } from "../services/gemini.js";

export async function getResponseWithFallback(prompt, Model) {
  try {
    if (Model === "groq") {
      const answer = await GroqStream(prompt);
      return {
        model: "groq",
        answer: answer
      };
    }
    else if (Model === "gemini") {
      const answer = await gemini(prompt);
      return {
        model: "gemini",
        answer: answer
      };
    } 
    else {
      throw new Error("Invalid model selected.");
    }
  } 
  catch (error) {
    console.log("Primary Model Failed.");
    console.log("Primary Error:", error.message);

    try {
      if (Model === "groq") {
        console.log("Switching to Gemini...");
        const fallbackAnswer = await gemini(prompt);
        console.log("Response Generated Successfully.");
        return {
          model: "gemini",
          answer: fallbackAnswer
        };
      } 
      else {
        console.log("Switching to Groq...");
        const fallbackAnswer = await main(prompt);
        console.log("Response Generated Successfully.");
        return {
          model: "groq",
          answer: fallbackAnswer
        };
      }
    } 
    catch (fallbackError) {
      throw new Error(
        `Both models failed.\nPrimary Error: ${error.message}\nFallback Error: ${fallbackError.message}`
      );
    }
  }
}