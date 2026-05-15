const db = require("../config/db");

exports.getPosts = (req, res) => {

    const sql = `
        SELECT
            posts.*,
            users.username,
            users.avatar
        FROM posts
        INNER JOIN users
        ON posts.user_id = users.id
        ORDER BY posts.id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            posts: result
        });
    });
};