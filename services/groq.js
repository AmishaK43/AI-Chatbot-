import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function main(prompt) {
  if (!prompt || !prompt.trim()) {
    throw new Error("Empty prompt provided to Groq.");
  }

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
}

export async function GroqStream(prompt) {
  if (!prompt || !prompt.trim()) {
    throw new Error("Empty prompt provided to Groq.");
  }

  const stream = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    stream: true,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  let finalText = "";

  for await (const chunk of stream) {
    const delta = chunk.choices?.[0]?.delta?.content;

    if (typeof delta === "string") {
      process.stdout.write(delta);   // print token immediately
      finalText += delta;            // also save full answer
    }
  }

  console.log(); // move to next line after streaming ends
  return finalText;
}