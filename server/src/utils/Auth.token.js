import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";

export function CreateAccessToken({ userId }) {
  const accesstoken = jwt.sign({ userId }, process.env.JWT_ACCESS_TOKEN, {
    expiresIn: "15m",
  });
  return accesstoken;
}

export function ReadAccessToken(accesstoken){
    return jwt.verify(accesstoken,process.env.JWT_ACCESS_TOKEN)
}

export function CreateRefeshToken({ userId }) {
  const refreshtoken = jwt.sign({ userId }, process.env.JWT_REFRESH_TOKEN, {
    expiresIn: "7d",
  });
  return refreshtoken;
}

export function ReadRefreshToken(refreshtoken){
    return jwt.verify(refreshtoken,process.env.JWT_REFRESH_TOKEN)
}
