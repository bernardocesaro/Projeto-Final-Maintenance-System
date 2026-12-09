const express = require("express");
const router  = express.Router();

const {
    equipmentController,
} = require("../controllers/equipmentController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/"      , authMiddleware.authenticate,                           equipmentController.getAllEquipments);
router.get("/:id"   , authMiddleware.authenticate,                           equipmentController.getEquipmentById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, equipmentController.createEquipment);
router.put("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, equipmentController.updateEquipment);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, equipmentController.deleteEquipment);

module.exports = router;