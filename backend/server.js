import express from "express";
import cors from "cors";
import { searchEuropePMC } from "./services/europePmc.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/search", async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: "Query is required" });
  }

  try {
    const results = await searchEuropePMC(q);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Scientific search failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🧠 Search-Med backend running on http://localhost:${PORT}`);
});
