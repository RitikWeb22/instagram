const express = require("express");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const authController = require("../controllers/auth.controller");
const authRouter = express.Router();
// register Route
authRouter.post(
  "/register",
  upload.single("profileImage"),
  authController.registerController,
);

// login route
authRouter.post("/login", authController.loginController);

module.exports = authRouter;
