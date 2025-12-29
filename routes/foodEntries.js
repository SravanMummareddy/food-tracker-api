const express = require("express");
const router = express.Router();

const { requireAuth } = require("../middleware/requireAuth");
const { logFoodEntry } = require("../services/foodEntryService");

const ALLOWED_MEAL_TYPES = new Set(["BREAKFAST", "LUNCH", "SNACK", "DINNER", "OTHER"]);

router.post("/", requireAuth, async (req, res) => {
    const userId = Number(req.userId);

    const {
        foodName,
        mealType,
        customMealName = null,
        eatenAt = null,
        calories,
        protein = null,
        carbs = null,
        fat = null,
        quantity = null,
        unit = null,
    } = req.body;

    // validation
    if (typeof foodName !== "string" || foodName.trim() === "") {
        return res.status(400).json({ error: "foodName must be a non-empty string" });
    }

    if (typeof mealType !== "string" || !ALLOWED_MEAL_TYPES.has(mealType)) {
        return res.status(400).json({ error: "mealType must be one of BREAKFAST, LUNCH, SNACK, DINNER, OTHER" });
    }

    if (typeof calories !== "number" || calories <= 0) {
        return res.status(400).json({ error: "calories must be a positive number" });
    }

    for (const [key, value] of Object.entries({ protein, carbs, fat })) {
        if (value !== null && (typeof value !== "number" || value < 0)) {
            return res.status(400).json({ error: `${key} must be a number >= 0 (or null)` });
        }
    }

    if (customMealName !== null && typeof customMealName !== "string") {
        return res.status(400).json({ error: "customMealName must be a string or null" });
    }

    if (quantity !== null && (typeof quantity !== "number" || quantity <= 0)) {
        return res.status(400).json({ error: "quantity must be a positive number or null" });
    }

    if (unit !== null && typeof unit !== "string") {
        return res.status(400).json({ error: "unit must be a string or null" });
    }

    let eatenAtDate = undefined;
    if (eatenAt) {
        const d = new Date(eatenAt);
        if (Number.isNaN(d.getTime())) {
            return res.status(400).json({ error: "eatenAt must be a valid ISO datetime string" });
        }
        eatenAtDate = d;
    }

    const entry = await logFoodEntry(userId, {
        foodName: foodName.trim(),
        mealType,
        customMealName: customMealName ? customMealName.trim() : null,
        eatenAt: eatenAtDate,
        calories,
        protein,
        carbs,
        fat,
        quantity,
        unit,
    });

    return res.status(201).json(entry);
});

module.exports = router;
