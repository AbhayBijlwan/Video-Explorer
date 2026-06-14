import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(req.body.password, salt);
    const newUser = new User({ ...req.body, password: hash });
    // const newUser = new User({
    //   username: "abhay",
    //   email: "a@b.com",
    //   password: "<hashed password here>",
    // });

    await newUser.save();
    res.status(200).send("user has been created");
  } catch (err) {
    console.log("error while formation ", err);
  }
};

export const signin = async (req, res) => {
  try {
    const user = await User.findOne({ name: req.body.name });

    if (!user) {
      return res.status(400).send("user not found , check name again");
    }

    const isCorrect = await bcrypt.compare(req.body.password, user.password);

    if (!isCorrect) {
      return res.status(400).send("password is wrong");
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY);
    //to avoid sending password in response 
    //user._doc to avoid sending unnecessary things
    const { password, ...others } = user._doc;

    res
      .cookie("access_token", token, {
        httpOnly: true,
      })
      .status(200)
      .json(others);
  } catch (err) {
    console.log("error while formation ", err);
  }
};
