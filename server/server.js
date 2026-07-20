import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/mood-matcher", async (req, res) => {
    const { mood } = req.body;

    if (!mood) {
        return res.status(400).json({
            error: "Mood is required",
        });
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
        Recommend exactly one movie title
        based on this mood: ${mood}

        Return only the movie title.
        Do not include explanations.
      `,
        });

        const movieTitle = response.text.trim();

        res.json({
            movieTitle,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to generate movie recommendation",
        });
    }
});

app.listen(5000, () => {
    console.log("Mood Matcher server running on port 5000");
});