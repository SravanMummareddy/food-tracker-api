require("dotenv").config();
const express = require("express");
const foodLogsRouter = require("./routes/foodLogs");
const authRouter = require("./routes/auth");
const meRouter = require("./routes/me");
const foodEntriesRouter = require("./routes/foodEntries");
const daySummaryRouter = require("./routes/daySummary");


const app = express();
const PORT = 3000;

app.use(express.json());
// health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

// mount routes
app.use("/food-logs", foodLogsRouter);
app.use("/auth", authRouter);
app.use("/me", meRouter);
app.use("/food-entries", foodEntriesRouter);
app.use("/days", daySummaryRouter);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
