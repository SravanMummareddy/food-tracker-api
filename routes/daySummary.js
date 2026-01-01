const express = require("express");
const router = express.Router();

const { requireAuth } = require("../middleware/requireAuth");
const { getDaySummary } = require("../services/daySummaryService");

router.get("/:date/summary", requireAuth, async (req, res) => {
    try {
        const userId = Number(req.userId);
        const { date } = req.params;

        const summary = await getDaySummary(userId, date);
        return res.json(summary);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});

module.exports = router;
