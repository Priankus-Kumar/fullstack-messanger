import mongoose from "mongoose";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import { sendFile } from "../services/storage.service.js";

export const UserController = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.userId } })
      .select("name email ProfilePic encryptionPublicKey")
      .sort({ name: 1 });

    return res.status(200).json({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const userconversationController = async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.user.userId);

    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: userObjectId },
            { receiverId: userObjectId },
          ],
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ["$senderId", userObjectId] },
              "$receiverId",
              "$senderId",
            ],
          },
          lastMessage: { $first: "$$ROOT" },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          user: {
            _id: "$user._id",
            name: "$user.name",
            email: "$user.email",
            ProfilePic: "$user.ProfilePic",
          },
          lastMessage: {
            _id: "$lastMessage._id",
            text: "$lastMessage.text",
            textIv: "$lastMessage.textIv",
            encrypted: "$lastMessage.encrypted",
            image: "$lastMessage.image",
            senderId: "$lastMessage.senderId",
            receiverId: "$lastMessage.receiverId",
            createdAt: "$lastMessage.createdAt",
          },
        },
      },
      { $sort: { "lastMessage.createdAt": -1 } },
    ]);

    return res.status(200).json({
      message: "Conversations fetched successfully",
      data: conversations,
    });
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getMessageController = async (req, res) => {
  try {
    const userId = req.user.userId;
    const otherUserId = req.params.id;

    if (!mongoose.isValidObjectId(otherUserId)) {
      return res.status(400).json({ message: "Invalid conversation user" });
    }

    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId },
      ],
    })
      .populate("senderId", "name email ProfilePic")
      .populate("receiverId", "name email ProfilePic")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      message: "Messages fetched successfully",
      data: messages,
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const sendMessage = async (req, res) => {
  try {

    const senderId = req.user.userId;
    const receiverId = req.params.id;
    const text = req.body.text?.trim() || "";
    const receiver = await User.findById(receiverId).select("_id");

    if (!mongoose.isValidObjectId(receiverId) || !receiver) {
      return res.status(404).json({ message: "Recipient not found" });
    }

    if (!text && !req.file) {
      return res.status(400).json({
        message: "Text or media is required",
      });
    }

    let image = "";

    if (req.file) {
      const uploadedFile = await sendFile(
        req.file.buffer,
        req.file.originalname
      );

      if (!uploadedFile?.url) {
        return res.status(500).json({
          message: "Media upload failed",
        });
      }

      image = uploadedFile.url;
    }

    const message = await Message.create({
      senderId,
      receiverId,
      text,
      textIv: "",
      encrypted: false,
      image,
      imageIv: "",
      imageType: req.file?.mimetype || "",
    });

    await message.populate([
      { path: "senderId", select: "name email ProfilePic" },
      { path: "receiverId", select: "name email ProfilePic" },
    ]);

    req.app
      .get("io")
      ?.to(`user:${senderId}`)
      .to(`user:${receiverId}`)
      .emit("message:new", message);

    return res.status(201).json({
      message: "Message sent successfully",
      data: message,
    });

  } catch (error) {
    console.error("Error sending message:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};