import { Server } from "socket.io";
import { ReadAccessToken } from "../utils/Auth.token.js";

export default function initializeSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: [
        process.env.CLIENT_URL || "http://localhost:5173",
        "http://localhost:5174",
      ],
      credentials: true,
    },
  });

  // userId -> number of open tabs/devices
  const onlineUsers = new Map();
  const broadcastPresence = () =>
    io.emit("presence:update", [...onlineUsers.keys()]);

  // Only logged-in users can connect
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Access token required"));

      socket.data.userId = String(ReadAccessToken(token).userId);
      next();
    } catch {
      next(new Error("Invalid access token"));
    }
  });

  io.on("connection", (socket) => {
    const { userId } = socket.data;

    // Private room: only this user's devices are in it
    socket.join(`user:${userId}`);
    onlineUsers.set(userId, (onlineUsers.get(userId) || 0) + 1);
    broadcastPresence();

    socket.on("disconnect", () => {
      const count = onlineUsers.get(userId) - 1;
      if (count > 0) onlineUsers.set(userId, count);
      else onlineUsers.delete(userId);
      broadcastPresence();
    });
  });

  return io;
}
