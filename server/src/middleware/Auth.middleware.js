import { ReadAccessToken } from "../utils/Auth.token.js";

export const Authenticate = async (req, res, next) => {
  const accessToken = req.headers.authorization?.split(" ")[1];
  try {
    const decoded = ReadAccessToken(accessToken);
    req.user = decoded;
    return next();
  } catch (error) {
    console.log("Error from the middleware", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
