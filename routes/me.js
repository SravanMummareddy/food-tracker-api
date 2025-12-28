const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/requireAuth");
const { findUserById } = require("../repositories/userRepository");

router.get("/", requireAuth, async (req, res) => {
    const user = await findUserById(Number(req.userId));
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json({ user });
});

module.exports = router;
