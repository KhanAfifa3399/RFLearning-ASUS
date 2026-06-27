#!/usr/bin/env node

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_API_KEY");

const prompt = process.argv.slice(2).join(" ");

if (!prompt) {
  console.log("Please enter a prompt");
  process.exit(1);
}

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const result = await model.generateContent(prompt);

console.log(result.response.text());