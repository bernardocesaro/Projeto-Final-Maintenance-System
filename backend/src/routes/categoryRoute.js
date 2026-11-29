const express = require("express");
const router  = express.Router();

const {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/"      , authenticate, getAllCategories);
router.get("/:id"   , authenticate, getCategoryById);
router.post("/"     , authenticate, authorize, createCategory);
router.put("/:id"   , authenticate, authorize, updateCategory);
router.delete("/:id", authenticate, authorize, deleteCategory);

module.exports = router;