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

module.exports = { createFoodEntry };
