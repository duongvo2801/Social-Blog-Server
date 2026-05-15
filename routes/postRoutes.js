const express = require("express");

const router = express.Router();

const db = require("../config/db");

const multer = require("multer");

const path = require("path");

const {
    getPosts
} = require("../controllers/postController");

// GET POSTS

router.get("/all", getPosts);

// STORAGE

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(
            null,
            "uploads/posts/"
        );
    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() +
            path.extname(
                file.originalname
            )
        );
    }
});

const upload = multer({
    storage: storage
});

// CREATE POST

router.post(
    "/create",
    upload.single("image"),
    (req, res) => {

        console.log(req.body);

        console.log(req.file);

        const {
            user_id,
            content,
            feeling
        } = req.body;

        const image =
            req.file
                ? req.file.filename
                : "";

        const sql =
            `
            INSERT INTO posts
            (
                user_id,
                content,
                feeling,
                image
            )
            VALUES(?,?,?,?)
            `;

        db.query(
            sql,
            [
                user_id,
                content,
                feeling,
                image
            ],
            (err, result) => {

                if (err) {

                    console.log(err);

                    return res.json({
                        success: false,
                        message: err.message
                    });
                }

                res.json({
                    success: true,
                    message: "Post Success"
                });
            }
        );
    }
);

module.exports = router;