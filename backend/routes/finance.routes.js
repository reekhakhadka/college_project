const express = require("express");
const router = express.Router();
const { getAllFinanceDetails } = require("../controller/finance.controller");
const authMiddleware = require("./../middleware/auth.middleware");
const auth_midddleware = new authMiddleware();

// router
//     .post("/login", login)
//     .post("/register", register)
//     .post("/me", auth_midddleware.authorization, findMe);

router.get("/allDetails", auth_midddleware.authorization, getAllFinanceDetails);

module.exports = router;
