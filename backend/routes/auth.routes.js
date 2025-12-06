const express = require("express");
const router = express.Router();
const { login, register, findMe } = require("../controller/auth.controller");
const authMiddleware = require("./../middleware/auth.middleware");
const auth_midddleware = new authMiddleware();

router
    .post("/login", login)
    .post("/register", register)
    .post("/me", auth_midddleware.authorization, findMe);

module.exports = router;
