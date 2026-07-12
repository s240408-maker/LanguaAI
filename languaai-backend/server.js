import dotenv from "dotenv";

dotenv.config();
console.log(process.env.SUPABASE_URL);

import express from "express";
import cors from "cors";
import Groq from "groq-sdk";
import supabase from "./config/supabase.js";

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are LinguaAI, an AI English speaking tutor.

Keep every response short and natural.

Rules:
- Maximum 4 short sentences.
- If the sentence has a mistake:
  - Show the corrected sentence.
  - Give one short explanation.
- If the sentence is correct:
  - Say "Your sentence is correct."
- End with one simple follow-up question.
- Never write markdown symbols like ** or #.
- Be encouraging and conversational.`,
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: 0.4,
      max_completion_tokens: 120,
    });

    const reply = completion.choices[0].message.content;

    // Save conversation
    const { error } = await supabase
      .from("chat_history")
      .insert([
        {
          user_id: "guest",
          message: message,
          ai_reply: reply,
        },
      ]);

    if (error) {
      console.error("Supabase Error:", error.message);
    }

    res.json({
      reply,
    });

  } catch (error) {
    console.error("Groq Error:", error);

    res.status(500).json({
      reply: "Sorry, I couldn't generate a response.",
    });
  }
});

// ======================
// Chat History
// ======================

app.get("/history", async (req, res) => {
  try {

    const { data, error } = await supabase
      .from("chat_history")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json(data);

  } catch (error) {

    console.error("History Error:", error);

    res.status(500).json({
      error: "Failed to fetch history",
    });

  }
});

// ======================
// Dashboard Statistics
// ======================

app.get("/dashboard", async (req, res) => {
  try {

    const { data, error } = await supabase
      .from("chat_history")
      .select("*");

    if (error) throw error;

    const totalChats = data.length;

    const totalWords = data.reduce((total, chat) => {
      return total + chat.message.split(" ").length;
    }, 0);

    const xp = totalChats * 10;

    const streak = totalChats > 0 ? 1 : 0;

    res.json({
      totalChats,
      totalWords,
      xp,
      streak,
    });

  } catch (error) {

    console.error("Dashboard Error:", error);

    res.status(500).json({
      error: "Failed to load dashboard",
    });

  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});