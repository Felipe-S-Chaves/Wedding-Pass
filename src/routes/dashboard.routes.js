const express = require("express");
const router = express.Router();
const DashboardController = require("../controllers/DashboardController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

router.get("/", auth, role(["admin", "cerimonialist"]), DashboardController.getResumo);

module.exports = router;