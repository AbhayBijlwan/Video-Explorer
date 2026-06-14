import express from "express";
import { signin, signup } from "../controllers/authentication.js";

const router = express.Router();

//create a user
router.post("/signup", signup);

//sign in
router.post("/signin",signin);

//login through google
//router.post("/google",);

export default router;
