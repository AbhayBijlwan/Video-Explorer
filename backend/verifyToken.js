import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.access_token;
  if (!token) {
    return res.status(401).send("no access token to verify");
  }

  jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(401).send("not a valid token");
    }

    //right side is the user we got from jwt token , verification like the data we were storing there , from jwt sign in.
    //we will add this user to req.user and then next it will go to controller , after verification
    req.user = user;
    next();
  });
};
