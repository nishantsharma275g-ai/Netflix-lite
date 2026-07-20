import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

    res.json({
      movieTitle: response.text.trim(),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to generate movie recommendation",
    });
  }
});

const frontendPath = path.join(
  __dirname,
  "../dist"
);

app.use(express.static(frontendPath));

app.use((req, res) => {
  res.sendFile(
    path.join(__dirname, "../dist/index.html")
  );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});