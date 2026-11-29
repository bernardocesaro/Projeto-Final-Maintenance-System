const express = require("express");
const router  = express.Router();

const {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
} = require("../controllers/technicianController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/"      , authenticate, getAllTechnicians);
router.get("/:id"   , authenticate, getTechnicianById);
router.post("/"     , authenticate, authorize, createTechnician);
router.put("/:id"   , authenticate, authorize, updateTechnician);
router.delete("/:id", authenticate, authorize, deleteTechnician);

module.exports = router;