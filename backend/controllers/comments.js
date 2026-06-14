import Comments from "../models/Comments.js";
import Video from "../models/Video.js";

export const addComments = async (req, res, next) => {
  const newComment = new Comments({ ...req.body, userId: req.user.id });
  try {
    const savedComment = await newComment.save();
    res.status(200).json({ "message saved:": savedComment });
  } catch (err) {
    console.log("err while adding comment:", err);
  }
};

// export const deleteComments = async (req, res, next) => {
//   try {
//     const removeComment = await Comments.findById(req.params.id);
//     const videoComment = await Video.findById(req.params.id);
//     if (
//       req.user.id === removeComment.userId ||
//       req.user.id === videoComment.userId
//     ) {
//       await Comments.findByIdAndDelete(req.params.id);
//       res.status(200).send("comment deleted successfully");
//     } else {
//       res.status(400).send("unauthorized process");
//     }
//   } catch (err) {
//     console.log("err while adding comment:", err);
//   }
// };


export const deleteComments = async (req, res, next) => {
  try {
    const commentId = req.params.id; // correct property
    if (!commentId)
      return res.status(400).json({ error: "Comment id is required" });

    // Find comment
    const removeComment = await Comments.findById(commentId);
    if (!removeComment)
      return res.status(404).json({ error: "Comment not found" });

    // Defensive: make sure req.user exists (verifyToken should set it)
    if (!req.user || !req.user.id) {
      return res
        .status(401)
        .json({ error: "Unauthorized: user not found on request" });
    }

    // Find the video using the comment's videoId (not the comment id)
    let videoComment = null;
    if (removeComment.videoId) {
      videoComment = await Video.findById(removeComment.videoId);
    }

    const requesterId = req.user.id.toString();
    const commentOwnerId = removeComment.userId
      ? removeComment.userId.toString()
      : null;
    const videoOwnerId =
      videoComment && videoComment.userId
        ? videoComment.userId.toString()
        : null;

    // Allow deletion if requester is either the comment owner or the video owner
    if (requesterId === commentOwnerId || requesterId === videoOwnerId) {
      await Comments.findByIdAndDelete(commentId);
      return res.status(200).json({ message: "Comment deleted successfully" });
    }

    return res
      .status(403)
      .json({
        error:
          "Unauthorized process — you don't have permission to delete this comment",
      });
  } catch (err) {
    console.error("err while deleting comment:", err);
    return res
      .status(500)
      .json({ error: "Internal server error", details: err.message });
  }
};


export const getComments = async (req, res, next) => {
  try {
    const findComments = await Comments.find({ videoId: req.params.videoId });
    //res.status(200).json({ "found comment:": findComments });
    res.status(200).json(findComments);
  } catch (err) {
    console.log("err while adding comment:", err);
  }
};
