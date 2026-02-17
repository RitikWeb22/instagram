const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const postModel = require("../models/post.model");
const imagekit = new ImageKit({
  privateKey: process.env.PRAVITE_IMAGEKIT_KEY, // This is the default and can be omitted
});

// create post logic
async function createPostController(req, res) {
  //   console.log(req.body, req.file);
  //   image store in database
  const postImg = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "postImage",
    folder: "instagram/posts",
  });

  const userId = req.user.id;
  //   create a post
  const post = await postModel.create({
    caption: req.body.caption,
    image: postImg.url,
    user: userId,
  });

  res.status(201).json({
    message: "Post created successfully!",
    post,
  });
}

// fetching all post
async function getPostController(req, res) {
  let userId = req.user.id;

  const post = await postModel.find({ user: userId });

  res.status(200).json({
    message: "Post fetching successfully",
    post,
  });
}

async function getDetailPostController(req, res) {
  // match the id
  let userId = req.user.id;
  let postId = req.params.postId;

  const post = await postModel.findById(postId);
  if (!post) {
    res.status(404).json({
      message: "post not found",
    });
  }

  const isValidUser = post.user.toString() === userId;

  if (!isValidUser) {
    return res.status(404).json({
      message: "forbidden content.",
    });
  }

  res.status(200).json({
    message: "Post fetching successfully",
    post,
  });
}

module.exports = {
  createPostController,
  getPostController,
  getDetailPostController,
};
