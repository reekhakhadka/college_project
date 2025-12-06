const express = require("express");
const router = express.Router();

const auth_routes = require("./auth.routes");
const finance_routes = require("./finance.routes");

router.use("/finance", finance_routes);

router.use("/auth", auth_routes);

router.use("/finance", finance_routes);

module.exports = router;
