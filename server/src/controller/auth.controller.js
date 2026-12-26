import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  CreateAccessToken,
  CreateRefeshToken,
  ReadRefreshToken,
} from "../utils/Auth.token.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isuserExist = await User.findOne({ email });
    if (isuserExist) {
      return res
        .status(401)
        .json({ message: "user already exist with this email." });
    }

    const NewUser = await User.create({
      email,
      name,
      password: await bcrypt.hash(password, 12),
    });
    /**
     * @token user of access and refresh
     */
    const accesstoken = CreateAccessToken({ userId: NewUser._id });
    const refreshtoken = CreateRefeshToken({ userId: NewUser._id });
    res.cookie("refreshtoken", refreshtoken, {
      httpOnly: true,
    });
    await User.findByIdAndUpdate(NewUser._id, {
      refreshtoken,
    });
    /**
     * @=================================
     * @=================================
     */

    res.status(201).json({
      meessage: "User is created succesfully.",
      data: {
        NewUser: {
          name: NewUser.name,
          email: NewUser.email,
          id: NewUser._id,
        },
        accesstoken,
      },
    });
  } catch (error) {
    console.log("Error from the register", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
      return res.status(401).json({ message: "Ivalid email and password." });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      isUserExist.password,
    );
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    /**
     * @token user of access and refresh
     */
    const accesstoken = CreateAccessToken({ userId: isUserExist._id });
    const refreshtoken = CreateRefeshToken({ userId: isUserExist._id });
    await User.findOneAndUpdate({ email }, { refreshtoken });
    res.cookie("refreshtoken", refreshtoken, {
      httpOnly: true,
    });
    /**
     * @=================================
     * @=================================
     */
    res.status(200).json({
      message: "Login successfully",
      data: {
        User: {
          isUserExist: {
            id: isUserExist._id,
            email: isUserExist.email,
            name: isUserExist.name,
          },
          accesstoken,
        },
      },
    });
  } catch (error) {
    console.log("Error from the login", error);
    res
      .status(500)
      .json({ message: "Internal server Error", error: error.message });
  }
};

export const logout = async (req, res) => {
  const refreshtoken = req.cookies.refreshtoken;
  if (refreshtoken) {
    try {
      const { userId } = ReadRefreshToken(refreshtoken);
      const user = await User.findById(userId);
      if (user?.refreshtoken == refreshtoken) {
        user.refreshtoken = null;
        await user.save();
      }
    } catch (error) {
      console.error("logout token invalid failed", error);
    }
  }
  res.clearCookie("refreshtoken", {
    httpOnly: true,
  });
  res.status(200).json({ message: "Logout successful" });
};

export const getMe = async (req, res) => {
  const { userId } = req.user;
  const user = await User.findById(userId);
  res.status(200).json({
    message: "User data fetched successfully.",
    data: {
      user: {
        email: user.email,
        name: user.name,
        id: user._id,
        role: user.role,
      },
    },
  });
};

export const Refresh = async (req, res) => {
  try {
    const refreshtoken = req.cookies.refreshtoken;
    if (!refreshtoken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    const { userId } = ReadRefreshToken(refreshtoken);
    const user = await User.findById(userId);

    if (!user || refreshtoken !== user.refreshtoken) {
      return res.status(401).json({
        message: "Unauthorized, refresh token mismatch",
      });
    }

    const accesstoken = CreateAccessToken({ userId: user._id });
    const newRefreshtoken = CreateRefeshToken({ userId: user._id });

    user.refreshtoken = newRefreshtoken;
    await user.save();

    res.cookie("refreshtoken", newRefreshtoken, { httpOnly: true });

    return res.status(200).json({
      message: "Token refreshed successfully",
      accesstoken,
    });
  } catch (error) {
    console.log("Error from refresh:", error);
    return res.status(401).json({ message: "Invalid or expired refresh token" });
  }
};
