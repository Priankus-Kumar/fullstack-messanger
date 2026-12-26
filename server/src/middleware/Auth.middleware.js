import { ReadAccessToken } from "../utils/Auth.token.js";

export const Authenticate = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access token missing" });
  }

  const accessToken = authorization.split(" ")[1];

  try {
    const decoded = ReadAccessToken(accessToken);
    req.user = decoded;
    return next();
  } catch (error) {
    console.error("Error from the middleware:", error.message);
    return res.status(401).json({ message: "Invalid or expired access token" });
  }
};
