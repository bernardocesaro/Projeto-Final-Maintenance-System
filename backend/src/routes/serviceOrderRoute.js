const express = require("express");
const router  = express.Router();

const {
    serviceOrderController,
} = require("../controllers/serviceOrderController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/"      , authMiddleware.authenticate,                           serviceOrderController.getAllServiceOrders);
router.get("/:id"   , authMiddleware.authenticate,                           serviceOrderController.getServiceOrderById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, serviceOrderController.createServiceOrder);
router.put("/:id"   , authMiddleware.authenticate,                           serviceOrderController.updateServiceOrder);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, serviceOrderController.deleteServiceOrder);

module.exports = router;