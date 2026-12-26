import express from "express";
import { Authenticate } from "../middleware/Auth.middleware.js";
import { getMessageController, sendMessage, UserController, userconversationController } from "../controller/msg.controller.js";
import { upload } from "../config/multer.config.js";
const router = express.Router();

router.get("/user", Authenticate, UserController)
router.get("/conversation", Authenticate, userconversationController)
router.get("/:id", Authenticate, getMessageController)
router.post("/send/:id", Authenticate, upload.single("media"), sendMessage)

export default router;
