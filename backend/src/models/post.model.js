const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    required: [true, "image is required to create a post "],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "user id is required to created a post "],
  },
});

const postModel = mongoose.model("posts", postSchema);

module.exports = postModel;
