import User from "../models/User.js";
import Video from "../models/Video.js";

export const updateUser = async (req, res) => {
  //req.params.id from the parameters
  //req.user.id from the verifyToken successful part
  if (req.params.id === req.user.id) {
    try {
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        {
          $set: req.body,
        },
        //it will give us the updated user
        { new: true }
      );
      res.status(200).json({
        message: "Successfully updated user",
        updatedUser,
      });
    } catch (err) {
      console.log("error while updating :", err);
    }
  } else {
    return res.status(400).send("not the owner for this functionality");
  }
};

export const deleteUser = async (req, res) => {
  //req.params.id from the parameters
  //req.user.id from the verifyToken successful part
  if (req.params.id === req.user.id) {
    try {
      const deletedUser = await User.findByIdAndDelete(req.params.id);
      res.status(200).json({ "successfully deleted user :": deletedUser });
    } catch (err) {
      console.log("error while deleting :", err);
    }
  } else {
    return res.status(400).send("not the owner for this functionality");
  }
};

export const getUser = async (req, res) => {
  try {
    const searchUser = await User.findById(req.params.id);
    //res.status(200).json({ "user found ": searchUser });
    res.status(200).json(searchUser);
  } catch (err) {
    console.log("error while finding :", err);
  }
};

//its like it will show people that i have subscribed . i.e :- i am logged in id (jwt) and the params.id is the youtube channel we opened , so we push that in my subscribedUser array
//and the find the user we pushed and increase its subscriber by one

//for subscribing or unsubscribing we will send in url sub/ {id} of some other user, cause we subscribing to his channel that why the other persons id , should come
export const subscribe = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, {
      $push: { subscribedUsers: req.params.id },
    });
    await User.findByIdAndUpdate(req.params.id, {
      $inc: {
        subscribers: 1,
      },
    });
    res.status(200).send("subscribed !");
  } catch (err) {
    console.log("error while creating :", err);
  }
};

export const unsubscribe = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { subscribedUsers: req.params.id },
    });
    await User.findByIdAndUpdate(req.params.id, {
      $inc: {
        subscribers: -1,
      },
    });
    res.status(200).send("unsubscribed successfully");
  } catch (err) {
    console.log("error while creating :", err);
  }
};


export const likeVideo = async (req, res, next) => {
  const logUser = req.user.id;
  const logVideo = req.params.videoId;
  try {
    await Video.findByIdAndUpdate(logVideo, {
      $addToSet: { likes: logUser },
      $pull: { dislikes: logUser },
    });
    res.status(200).send("video liked");
  } catch (err) {
    console.log("err while liking :", likeVideo);
  }
};

export const dislikeVideo = async (req, res,next) => {
  const logUser = req.user.id;
  const logVideo = req.params.videoId;
  try {
    await Video.findByIdAndUpdate(logVideo, {
      $addToSet: { dislikes: logUser },
      $pull: { likes: logUser },
    });
    res.status(200).send("video disliked");
  } catch (err) {
    console.log("err while disliking:", err);
  }
};
