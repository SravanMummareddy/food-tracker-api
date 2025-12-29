const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { findUserByEmail, createUser } = require("../repositories/userRepository");
const { createDefaultSettingsForUser } = require("../repositories/userSettingsRepository");


function signToken(userId) {
    return jwt.sign(
        { sub: userId }, // subject = user id
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
}

async function register({ email, password, name }) {
    const existing = await findUserByEmail(email);
    if (existing) {
        const err = new Error("Email already in use");
        err.statusCode = 409;
        throw err;
    }

    const passwordHash = await bcrypt.hash(password, 12); // 12 is a good default
    const user = await createUser(email, passwordHash, name);
    await createDefaultSettingsForUser(user.id);
    const token = signToken(user.id);

    return { user, token };
}

async function login({ email, password }) {
    const userRecord = await findUserByEmail(email);
    if (!userRecord) {
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }

    const ok = await bcrypt.compare(password, userRecord.passwordHash);
    if (!ok) {
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }

    const token = signToken(userRecord.id);
    // return safe user shape (no passwordHash)
    const user = { id: userRecord.id, email: userRecord.email, name: userRecord.name, createdAt: userRecord.createdAt };

    return { user, token };
}

module.exports = { register, login };
