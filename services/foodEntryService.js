const { createFoodEntry } = require("../repositories/foodEntryRepository");

async function logFoodEntry(userId, payload) {
    return createFoodEntry(userId, payload);
}

module.exports = { logFoodEntry };
