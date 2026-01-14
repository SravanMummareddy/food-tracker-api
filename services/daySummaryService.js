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

function parseLocalDateYYYYMMDD(dateStr) {
    // Expect "YYYY-MM-DD"
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if (!m) return null;

    const year = Number(m[1]);
    const month = Number(m[2]); // 1-12
    const day = Number(m[3]);   // 1-31

    // Create LOCAL midnight (month is 0-based in JS Date)
    const d = new Date(year, month - 1, day, 0, 0, 0, 0);

    // Validate date (catches 2025-02-30 etc.)
    if (
        d.getFullYear() !== year ||
        d.getMonth() !== month - 1 ||
        d.getDate() !== day
    ) {
        return null;
    }

    return d;
}


async function getDaySummary(userId, dateStr) {


    const start = parseLocalDateYYYYMMDD(dateStr);
    if (!start) {
        throw new Error('date must be in format YYYY-MM-DD');
    }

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
        date: dateStr,
        goalCalories,
        consumedCalories,
        caloriesLeft: goalCalories - consumedCalories,
        meals: groupByMeal(entries),
    };
}

module.exports = { getDaySummary };
