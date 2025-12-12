const express = require("express");
const { signin, signout } = require("../controllers/auth.controller");

const router = express.Router();

// POST auth/signin
router.post("/signin", signin);

// GET auth/signout
router.get("/signout", signout);

module.exports = router;
