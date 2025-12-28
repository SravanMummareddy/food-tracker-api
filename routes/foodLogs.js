const express = require("express");
const router = express.Router();

const { createFoodLog, getAllFoodLogs } = require("../services/foodLogService");
const { requireAuth } = require("../middleware/requireAuth");

// POST /food-logs (protected)
router.post("/", requireAuth, async (req, res) => {
    const userId = Number(req.userId); // comes from requireAuth middleware
    const { foodName, calories } = req.body;

    if (typeof foodName !== "string" || foodName.trim() === "") {
        return res.status(400).json({ error: "foodName must be a non-empty string" });
    }

    if (typeof calories !== "number" || calories <= 0) {
        return res.status(400).json({ error: "calories must be a positive number" });
    }

    const newLog = await createFoodLog(userId, foodName.trim(), calories);
    return res.status(201).json(newLog);
});

// GET /food-logs (protected, returns only this user's logs)
router.get("/", requireAuth, async (req, res) => {
    const userId = Number(req.userId);
    const logs = await getAllFoodLogs(userId);
    return res.json({ count: logs.length, data: logs });
});

module.exports = router;
