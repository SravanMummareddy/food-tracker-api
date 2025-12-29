const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

// Prisma v7 requires either adapter or accelerateUrl.
// We'll use adapter with your existing DATABASE_URL.

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const prisma = new PrismaClient({
    adapter,
    log: ["error", "warn"],
});
//console.log("Prisma models:", Object.keys(prisma));


module.exports = prisma;
