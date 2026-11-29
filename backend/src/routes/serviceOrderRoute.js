const express = require("express");
const router  = express.Router();

const {
    getAllServiceOrders,
    getServiceOrderById,
    createServiceOrder,
    updateServiceOrder,
    deleteServiceOrder,
} = require("../controllers/serviceOrderController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/"      , authenticate, getAllServiceOrders);
router.get("/:id"   , authenticate, getServiceOrderById);
router.post("/"     , authenticate, authorize, createServiceOrder);
router.put("/:id"   , authenticate, updateServiceOrder);
router.delete("/:id", authenticate, authorize, deleteServiceOrder);

module.exports = router;