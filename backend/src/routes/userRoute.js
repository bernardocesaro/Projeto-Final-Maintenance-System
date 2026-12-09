const express = require("express");
const router  = express.Router();

const {
    userController,
} = require("../controllers/userController");

const {
    authMiddleware,
} = require("../middleware/authMiddleware");

router.get("/me"    , authMiddleware.authenticate,                           userController.getMyUser);
router.get("/"      , authMiddleware.authenticate, authMiddleware.authorize, userController.getAllUsers);
router.get("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, userController.getUserById);
router.post("/"     , authMiddleware.authenticate, authMiddleware.authorize, userController.createUser);
router.put("/:id"   , authMiddleware.authenticate, authMiddleware.authorize, userController.updateUser);
router.delete("/:id", authMiddleware.authenticate, authMiddleware.authorize, userController.deleteUser);

module.exports = router;