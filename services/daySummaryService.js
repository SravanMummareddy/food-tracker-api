const {
    getEntriesForDay,
    getDailyTotals,
} = require("../repositories/foodEntryRepository");
const { getSettingsByUserId } = require("../repositories/userSettingsRepository");

function groupByMeal(entries) {
    const result = {};

    for (const entry of entries) {
        const key =
            entry.mealType === "OTHER" && entry.customMealName
                ? entry.customMealName
                : entry.mealType;

        if (!result[key]) {
            result[key] = { calories: 0, protein: 0, carbs: 0, fat: 0 };
        }

        result[key].calories += entry.calories;
        result[key].protein += entry.protein || 0;
        result[key].carbs += entry.carbs || 0;
        result[key].fat += entry.fat || 0;
    }

    return result;
}

async function getDaySummary(userId, dateStr) {
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) {
        throw new Error("Invalid date");
    }

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const [entries, totals, settings] = await Promise.all([
        getEntriesForDay(userId, start, end),
        getDailyTotals(userId, start, end),
        getSettingsByUserId(userId),
    ]);

    const consumedCalories = totals._sum.calories || 0;
    const goalCalories = settings?.dailyCalorieGoal || 2000;

    return {
        date: start.toISOString().slice(0, 10),
        goalCalories,
        consumedCalories,
        caloriesLeft: goalCalories - consumedCalories,
        meals: groupByMeal(entries),
    };
}

module.exports = { getDaySummary };
