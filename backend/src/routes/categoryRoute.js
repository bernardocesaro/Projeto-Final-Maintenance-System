const express = require("express");
const router  = express.Router();

const {
    categoryController,
} = require("../controllers/categoryController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/"      , authMiddleware.authenticate,                           categoryController.getAllCategories);
router.get("/:id"   , authMiddleware.authenticate,                           categoryController.getCategoryById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, categoryController.createCategory);
router.put("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, categoryController.updateCategory);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, categoryController.deleteCategory);

module.exports = router;