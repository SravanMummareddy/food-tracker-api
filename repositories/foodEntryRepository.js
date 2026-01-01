const prisma = require("./prismaClient");

async function createFoodEntry(userId, data) {
    return prisma.foodEntry.create({
        data: {
            userId,
            eatenAt: data.eatenAt,
            mealType: data.mealType,
            customMealName: data.customMealName,
            foodName: data.foodName,
            quantity: data.quantity,
            unit: data.unit,
            calories: data.calories,
            protein: data.protein,
            carbs: data.carbs,
            fat: data.fat,
        },
    });
}

async function getEntries(userId) {
    return prisma.foodEntry.findMany({
        where: {
            userId,
        },
    });
}

async function deleteFoodEntry(userId, foodEntryId) {
    return prisma.foodEntry.delete({
        where: {
            id: foodEntryId,
            userId,
        },
    });
}

async function updateFoodEntry(userId, foodEntryId, data) {
    return prisma.foodEntry.update({
        where: {
            id: foodEntryId,
            userId,
        },
        data,
    });
}


async function getFoodEntry(userId, foodEntryId) {
    return prisma.foodEntry.findUnique({
        where: {
            id: foodEntryId,
            userId,
        },
    });
}

async function getEntriesForDay(userId, start, end) {
    return prisma.foodEntry.findMany({
        where: {
            userId,
            eatenAt: {
                gte: start,
                lt: end,
            },
        },
    });
}

async function getDailyTotals(userId, start, end) {
    return prisma.foodEntry.aggregate({
        where: {
            userId,
            eatenAt: {
                gte: start,
                lt: end,
            },
        },
        _sum: {
            calories: true,
            protein: true,
            carbs: true,
            fat: true,
        },
    });
}

module.exports = { createFoodEntry, getEntries, deleteFoodEntry, updateFoodEntry, getFoodEntry, getEntriesForDay, getDailyTotals };
