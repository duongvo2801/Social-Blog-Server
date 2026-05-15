const express = require("express");

const router = express.Router();

const multer = require("multer");

const {
    register,
    login,
    getUser,
    updateUser,
    uploadAvatar
} = require("../controllers/authController");

// STORAGE

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/avatar/");
    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    }
});

const upload = multer({
    storage: storage
});

// ROUTES

router.post("/register", register);

router.post("/login", login);

router.get("/user/:id", getUser);

router.put("/update/:id", updateUser);

router.post(
    "/upload/:id",
    upload.single("avatar"),
    uploadAvatar
);

module.exports = router;