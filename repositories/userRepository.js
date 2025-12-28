const prisma = require("./prismaClient");

async function findUserByEmail(email) {
    return prisma.user.findUnique({ where: { email } });
}

async function findUserById(id) {
    return prisma.user.findUnique({
        where: { id },
        select: { id: true, email: true, name: true, createdAt: true },
    });
}

async function createUser(email, passwordHash, name) {
    return prisma.user.create({
        data: { email, passwordHash, name },
        select: { id: true, email: true, name: true, createdAt: true },
    });
}

module.exports = { findUserByEmail, findUserById, createUser };
