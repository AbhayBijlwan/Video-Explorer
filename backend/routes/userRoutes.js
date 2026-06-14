import express from "express";
import {
  deleteUser,
  getUser,
  subscribe,
  updateUser,
  unsubscribe,
  likeVideo,
  dislikeVideo,
} from "../controllers/user.js";
import { verifyToken } from "../verifyToken.js";

const router = express.Router();

//update a user
router.put("/:id", verifyToken, updateUser);

//delete a user
router.delete("/:id", verifyToken, deleteUser);

//getUser
router.get("/:id", getUser);

//subscribe
router.put("/sub/:id", verifyToken, subscribe);

//unsubscribe
router.put("/unsub/:id", verifyToken, unsubscribe);

//like a video
router.put("/like/:videoId", verifyToken, likeVideo);

//dislike a video
router.put("/dislike/:videoId", verifyToken, dislikeVideo);

export default router;
