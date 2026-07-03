const express = require("express");
const router = express.Router();
const GuestController = require("../controllers/GuestController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

router.get("/", auth, role(["admin", "cerimonialist"]), GuestController.getAll);
router.get("/:id", auth, role(["admin", "cerimonialist"]), GuestController.getById);
router.post("/", auth, role(["admin"]), GuestController.create);
router.put("/:id", auth, role(["admin"]), GuestController.update);
router.delete("/:id", auth, role(["admin"]), GuestController.remove);

router.put("/:id/checkin", auth, role(["admin", "cerimonialist"]), GuestController.checkin);
router.put("/:id/checkout", auth, role(["admin"]), GuestController.checkout);

module.exports = router;