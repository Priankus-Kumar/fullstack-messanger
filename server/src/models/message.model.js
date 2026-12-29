import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      trim: true,
      default: "",
    },
    textIv: {
      type: String,
      default: "",
    },
    encrypted: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      default: "",
    },
    imageIv: {
      type: String,
      default: "",
    },
    imageType: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

const Message = mongoose.model("Message", messageSchema);

export default Message;