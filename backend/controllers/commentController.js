const Comment = require("../models/Comment");


const addComment = async (req, res) => {

  try {

    const comment =
      await Comment.create(req.body);

    res.json(comment);

  } catch (error) {

    res.status(500).json({
      message:error.message,
    });

  }

};


const getComments = async (req, res) => {

  try {

    const comments =
      await Comment.find({
        postId:req.params.postId,
      });

    res.json(comments);

  } catch (error) {

    res.status(500).json({
      message:error.message,
    });

  }

};

module.exports = {
  addComment,
  getComments,
};