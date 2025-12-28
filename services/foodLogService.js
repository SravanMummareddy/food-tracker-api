const repo = require("../repositories/foodLogRepository");

async function createFoodLog(userId, foodName, calories) {
    return repo.createFoodLog(userId, foodName, calories);
}

async function getAllFoodLogs(userId) {
    return repo.getAllFoodLogs(userId);
}

module.exports = { createFoodLog, getAllFoodLogs };
