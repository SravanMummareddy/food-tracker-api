const prisma = require("./prismaClient");

async function createFoodLog(userId, foodName, calories) {
    return prisma.foodLog.create({
        data: { userId, foodName, calories },
    });
}

async function getAllFoodLogs(userId) {
    return prisma.foodLog.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
}

module.exports = {
    createFoodLog,
    getAllFoodLogs,
};
