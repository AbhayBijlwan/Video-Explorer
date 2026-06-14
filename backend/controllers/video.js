import User from "../models/User.js";
import Video from "../models/Video.js";

//it is same like signing up a user , in authentication
export const addVideo = async (req, res) => {
  //this is only schema part
  const newVideo = new Video({ userId: req.user.id, ...req.body });
  try {
    const saveVideo = await newVideo.save();
    res.status(200).send("video created");
  } catch (err) {
    console.log("error while adding a video :", err);
  }
};

export const updateVideo = async (req, res, next) => {
  try {
    const updatingVideoReq = await Video.findById(req.params.id);
    if (req.user.id === updatingVideoReq.userId) {
      const updatedVideo = await Video.findByIdAndUpdate(
        req.params.id,
        {
          $set: req.body,
        },
        { new: true }
      );
      res.status(200).json({ "video updated successfully :": updatedVideo });
    }
  } catch (err) {
    console.log("error while creating :", err);
  }
};

export const getVideo = async (req, res) => {
  try {
    const foundVideo = await Video.findById(req.params.id);
    //res.status(200).json({ "found video :": foundVideo });
    res.status(200).json(foundVideo);
  } catch (err) {
    "can't find video :", err;
  }
};

export const deleteVideo = async (req, res, next) => {
  try {
    const updatingVideoReq = await Video.findById(req.params.id);
    if (req.user.id === updatingVideoReq.userId) {
      const deletedVideo = await Video.findByIdAndDelete(req.params.id);
      res.status(200).json({ "video deleted successfully :": deletedVideo });
    }
  } catch (err) {
    console.log("error while deleting :", err);
  }
};

export const addViews = async (req, res, next) => {
  try {
    const incViews = await Video.findByIdAndUpdate(req.params.id, {
      $inc: { views: 1 },
    });
    res.status(200).send("views increased");
  } catch (err) {
    console.log("cant addViews", err);
  }
};

export const trendVideo = async (req, res, next) => {
  try {
    //console.log("req:",req)
    //most trending video according to most views = -1
    //if views=1 , least view on top
    const topVideoes = await Video.find().sort({ views: -1 });
    res.status(200).json(topVideoes);
  } catch (err) {
    console.log("cant trend", err);
  }
};

export const randomVideo = async (req, res, next) => {
  try {
    const randomVideos = await Video.aggregate([{ $sample: { size: 10 } }]); // size of random video we are returning ,
    //if size more than , number of videos it will return all the videos
    res.status(200).json(randomVideos);
  } catch (err) {
    console.log("cant random", err);
  }
};

//from the logged in user.id finds its all subscribed videos , and from those videos id get all the videos body
export const subVideo = async (req, res, next) => {
  try {
    const userSubs = await User.findById(req.user.id);
    const subChannels = userSubs.subscribedUsers;

    //after getting all the vidoes , we will fetch their info one-by-one
    //promise cause we are finding all the channels
    const list = await Promise.all(
      subChannels.map((channelId) => {
        //comparing userId field of video schema to the ids in subscribedUsers field array of logged in user
        return Video.find({ userId: channelId });
      })
    );
    //flat to avoid unnecessary array
    //sort bringing latest first
    res.status(200).json(list.flat().sort((a, b) => b.createdAt - a.createdAt));
  } catch (err) {
    console.log("cant subVideo", err);
  }
};

export const searchByTags = async (req, res, next) => {
  //to get tags from url , query
  //split using comma :- ","
  const getTags = req.query.tags.split(",");
  try {
    const videoFound = await Video.find({ tags: { $in: getTags } }).limit(5);
    res.status(200).json(videoFound);
    //res.status(200).json({ "videos found :": videoFound });
  } catch (err) {
    console.log("err while searchbyTags :", err);
  }
};

export const searchByTitle = async (req, res, next) => {
  const titleByQuery = req.query.title;
  try {
    const titleSearch = await Video.find({
      title: { $regex: titleByQuery, $options: "i" }, //regex search for word in whole title
      //option"i" , means upperCase and lowerCase are not important
    }).limit(5);
res.status(200).json(titleSearch);
    //res.status(200).json({ "video by title :": titleSearch });
  } catch (err) {
    console.log("err while searchbyTitle :", err);
  }
};
