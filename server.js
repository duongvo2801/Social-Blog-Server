const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const postRoutes =
    require("./routes/postRoutes");


const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(
    "/api/post",
    postRoutes
);

app.use(
    "/uploads/avatar",
    express.static("uploads/avatar")
)

app.use(
    "/uploads/posts",
    express.static("uploads/posts")
)

app.listen(3000, () => {
    console.log("Server running on port 3000");
});