const express = require("express");
const router  = express.Router();

const {
    getMyUser,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} = require("../controllers/userController");

const {
    authenticate,
    authorize,
} = require("../middleware/authMiddleware");

router.get("/me"    , authenticate, getMyUser);
router.get("/"      , authenticate, authorize, getAllUsers);
router.get("/:id"   , authenticate, authorize, getUserById);
router.post("/"     , authenticate, authorize, createUser);
router.put("/:id"   , authenticate, authorize, updateUser);
router.delete("/:id", authenticate, authorize, deleteUser);

module.exports = router;