const express = require("express");
const postController = require("../controllers/post.controller");
const multer = require("multer");
const identifyUser = require("../middlewares/auth.middleware");
const upload = multer({ storage: multer.memoryStorage() });

const postRoute = express.Router();

// post create route
postRoute.post(
  "/create-post",
  upload.single("images"),
  identifyUser,
  postController.createPostController,
);

// get all post
postRoute.get("/posts", identifyUser, postController.getPostController);

// get specific post detail
postRoute.get(
  "/posts/details/:postId",
  identifyUser,
  postController.getDetailPostController,
);

module.exports = postRoute;
