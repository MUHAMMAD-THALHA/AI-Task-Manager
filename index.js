import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.send("AI Task Manager API 🚀");
});

// Main AI route
app.post("/task", async (req, res) => {
  const { type, text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  let prompt;

  if (type === "summary") {
    prompt = `Summarize this:\n${text}`;
  } else if (type === "email") {
    prompt = `Write a professional email:\n${text}`;
  } else if (type === "report") {
    prompt = `Convert into structured report:\n${text}`;
  } else {
    prompt = text;
  }

  try {
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false
      }
    );

    res.json({
      success: true,
      result: response.data.response
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Ollama not responding"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});