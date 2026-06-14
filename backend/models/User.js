import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    img: {
      type: String,
    },
    //how many subscriber does he have , we will show here
    subscribers: {
      type: Number,
      default: 0,
    },
    //the user that he will subscribe to , we will show here
    subscribedUsers: {
      type: [String],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema); // first model name and then the schema it will follow
