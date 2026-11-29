const express = require("express");
const router  = express.Router();

const {
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
} = require("../controllers/locationController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/"      , authenticate, getAllLocations);
router.get("/:id"   , authenticate, getLocationById);
router.post("/"     , authenticate, authorize, createLocation);
router.put("/:id"   , authenticate, authorize, updateLocation);
router.delete("/:id", authenticate, authorize, deleteLocation);

module.exports = router;