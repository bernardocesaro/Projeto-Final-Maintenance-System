const express = require("express");
const router  = express.Router();

const {
    technicianController,
} = require("../controllers/technicianController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/"      , authMiddleware.authenticate,                           technicianController.getAllTechnicians);
router.get("/:id"   , authMiddleware.authenticate,                           technicianController.getTechnicianById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, technicianController.createTechnician);
router.put("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, technicianController.updateTechnician);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, technicianController.deleteTechnician);

module.exports = router;