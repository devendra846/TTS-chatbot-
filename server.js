const express = require("express");
const cors = require("cors");
const { createClient } = require("@deepgram/sdk");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

app.post("/tts", async (req, res) => {
  try {
    const { text } = req.body;

    const { result, error } = await deepgram.speak.request(
      { text },
      {
        model: "aura-asteria-en", // voice
        encoding: "linear16",
        container: "wav",
      }
    );

    if (error) throw error;

    const buffer = Buffer.from(await result.arrayBuffer());
    res.setHeader("Content-Type", "audio/wav");
    res.send(buffer);
  } catch (err) {
    console.error("TTS Error:", err);
    res.status(500).json({ error: "Text-to-speech failed" });
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
