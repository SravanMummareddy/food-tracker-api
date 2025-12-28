const express = require("express");
const router = express.Router();
const { register, login } = require("../services/authService");

// POST /auth/register
router.post("/register", async (req, res) => {
    const { email, password, name } = req.body;

    if (typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email is required" });
    }
    if (typeof password !== "string" || password.length < 8) {
        return res.status(400).json({ error: "Password must be at least 8 characters" });
    }
    if (name != null && typeof name !== "string") {
        return res.status(400).json({ error: "name must be a string" });
    }

    try {
        const result = await register({ email: email.trim().toLowerCase(), password, name });
        return res.status(201).json(result);
    } catch (err) {
        return res.status(err.statusCode || 500).json({ error: err.message || "Server error" });
    }
});

// POST /auth/login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ error: "email and password are required" });
    }

    try {
        const result = await login({ email: email.trim().toLowerCase(), password });
        return res.json(result);
    } catch (err) {
        return res.status(err.statusCode || 500).json({ error: err.message || "Server error" });
    }
});

module.exports = router;
