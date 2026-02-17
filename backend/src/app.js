// server creating and cofiguration

const express = require("express");
const authRouter = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const postRoute = require("./routes/post.route");

const app = express();
app.use(express.json());
app.use(cookieParser());

// authentication routes
app.use("/api/auth", authRouter);

// post routes
app.use("/api", postRoute);

module.exports = app;
