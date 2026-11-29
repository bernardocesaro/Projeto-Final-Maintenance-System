const express = require("express");
const router  = express.Router();

const {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
} = require("../controllers/equipmentController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/"      , authenticate, getAllEquipments);
router.get("/:id"   , authenticate, getEquipmentById);
router.post("/"     , authenticate, authorize, createEquipment);
router.put("/:id"   , authenticate, authorize, updateEquipment);
router.delete("/:id", authenticate, authorize, deleteEquipment);

module.exports = router;