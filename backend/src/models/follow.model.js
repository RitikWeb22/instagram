const mongoose = require("mongoose");

const followSchema = new mongoose.Schema(
  {
    follwers: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "Follower is required"],
    },
    followee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "Followee is required"],
    },
  },
  { timestamps: true },
);

const followModel = mongoose.model("follows", followSchema);

module.exports = followModel;
