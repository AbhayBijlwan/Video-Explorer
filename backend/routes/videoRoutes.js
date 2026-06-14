import express from "express";
import { verifyToken } from "../verifyToken.js";
import {
  addVideo,
  addViews,
  deleteVideo,
  getVideo,
  randomVideo,
  searchByTags,
  searchByTitle,
  subVideo,
  trendVideo,
  updateVideo,
} from "../controllers/video.js";

const router = express.Router();

//create a video
router.post("/", verifyToken, addVideo);

//get a video
router.get("/find/:id", getVideo);

//update a video
router.put("/update/:id", verifyToken, updateVideo);

//create a video
router.delete("/delete/:id", verifyToken, deleteVideo);

//update views of video
router.put("/view/:id", addViews);

//get trending videos
router.get("/trend", trendVideo);

//random videos
router.get("/random", randomVideo);

//subscribed channel videoes
router.get("/subcribedVideoes", verifyToken, subVideo);

//subscribed channel videoes
router.get("/tags", verifyToken, searchByTags);

//subscribed channel videoes
router.get("/searchby", verifyToken, searchByTitle);


export default router;
