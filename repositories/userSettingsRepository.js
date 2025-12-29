const prisma = require("./prismaClient");

async function createDefaultSettingsForUser(userId) {
    return prisma.userSettings.create({
        data: { userId }, // uses default dailyCalorieGoal = 2000
    });
}

async function getSettingsByUserId(userId) {
    return prisma.userSettings.findUnique({
        where: { userId },
    });
}

module.exports = {
    createDefaultSettingsForUser,
    getSettingsByUserId,
};
