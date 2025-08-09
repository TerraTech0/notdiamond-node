import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import routePrompt from "./routes/routePrompt.js";
import callLLM from "./routes/callLLM.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api", routePrompt);
app.use("/api", callLLM);

// Add a default route for the root URL
app.get("/", (req, res) => {
  res.send("Welcome to the NotDiamond API!");
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});