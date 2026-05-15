const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.register = (req, res) => {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {

        return res.json({
            success: false,
            message: "Please fill all fields"
        });
    }

    const checkEmail =
        "SELECT * FROM users WHERE email=?";

    db.query(checkEmail, [email], async (err, result) => {

        if (result.length > 0) {

            return res.json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const sql =
            "INSERT INTO users(username,email,password) VALUES(?,?,?)";

        db.query(
            sql,
            [username, email, hashedPassword],
            (err, result) => {

                if (err) {

                    return res.json({
                        success: false,
                        message: err.message
                    });
                }

                res.json({
                    success: true,
                    message: "Register Success"
                });
            }
        );
    });
};

exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.json({
            success: false,
            message: "Please fill all fields"
        });
    }

    const sql =
        "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], async (err, result) => {

        if (result.length === 0) {

            return res.json({
                success: false,
                message: "User not found"
            });
        }

        const user = result[0];

        const isMatch =
            await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.json({
                success: false,
                message: "Wrong password"
            });
        }

        res.json({
            success: true,
            message: "Login Success",
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                avatar: user.avatar
            }
        });
    });
};

exports.getUser = (req, res) => {

    const id = req.params.id;

    const sql =
        "SELECT * FROM users WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {

            return res.json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            user: result[0]
        });
    });
};

exports.updateUser = (req, res) => {

    const id = req.params.id;

    const {
        username,
        email,
        password
    } = req.body;

    const sql =
        "UPDATE users SET username=?, email=?, password=? WHERE id=?";

    db.query(
        sql,
        [username, email, password, id],
        (err, result) => {

            if (err) {

                return res.json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                message: "Update Success"
            });
        }
    );
};

exports.uploadAvatar = (req, res) => {

    const id = req.params.id;

    const avatar =
        req.file.filename;

    const sql =
        "UPDATE users SET avatar=? WHERE id=?";

    db.query(
        sql,
        [avatar, id],
        (err, result) => {

            if (err) {

                return res.json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                avatar: avatar,
                message: "Upload Success"
            });
        }
    );
};