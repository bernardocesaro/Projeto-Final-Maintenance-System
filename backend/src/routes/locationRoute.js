const express = require("express");
const router  = express.Router();

const {
    locationController,
} = require("../controllers/locationController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/"      , authMiddleware.authenticate,                           locationController.getAllLocations);
router.get("/:id"   , authMiddleware.authenticate,                           locationController.getLocationById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, locationController.createLocation);
router.put("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, locationController.updateLocation);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, locationController.deleteLocation);

module.exports = router;