// logics

const jwt = require("jsonwebtoken");
const userModel = require("../models/auth.model");
const bcrypt = require("bcryptjs");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
  privateKey: process.env.PRAVITE_IMAGEKIT_KEY, // This is the default and can be omitted
});
// register controller
async function registerController(req, res) {
  const { username, email, password, bio } = req.body;
  // profile image
  let profileImage = req.file;

  let profileImageUrl = undefined;
  if (profileImage) {
    try {
      const profile = await imagekit.files.upload({
        file: await toFile(Buffer.from(profileImage.buffer), "file"),
        fileName: "profile",
        folder: "instagram/users",
      });

      profileImageUrl = profile.url;
    } catch (error) {
      res.status(404).json({
        message: "image is not store",
      });
    }
  }

  // check user already exist or not
  const isUserAlreadyRegistered = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // agar exist krta hai  tho
  if (isUserAlreadyRegistered) {
    return res.status(409).json({
      message:
        "user is already exits with " +
        (isUserAlreadyRegistered.username === username
          ? "this username" + username
          : "this email id" + email),
    });
  }

  // password protected before storing
  const newPassword = await bcrypt.hash(password, 10);

  // profile image store

  // created user
  const user = await userModel.create({
    username,
    email,
    password: newPassword,
    bio,
    profileImage: profileImageUrl,
  });

  //   set token
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "2d",
  });
  res.cookie("token", token);

  res.status(200).json({
    message: "User is registered successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

// login user
async function loginController(req, res) {
  const { username, email, password } = req.body;
  // check user already exits or not
  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // if agar user exit nahi krta
  if (!user) {
    return res.status(404).json({
      message: "user is not registered with this username or email",
    });
  }
  // password match krta hai ya nahi
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  //   agar password galat hai
  if (!isPasswordCorrect) {
    return res.status(401).json({
      messsage: "Invalid passoword",
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "2d",
  });
  res.cookie("token", token);
  res.status(200).json({
    message: "user loggeded Successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

module.exports = { registerController, loginController };
