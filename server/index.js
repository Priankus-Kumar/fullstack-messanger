import app from "./src/app/app.js";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.config.js";
import { createServer } from "node:http";
import initializeSocket from "./src/services/socket.server.js";

dotenv.config();

const port = process.env.PORT;

const httpServer = createServer(app);
const io = initializeSocket(httpServer);
app.set("io", io);

connectDB();

httpServer.listen(port, () => {
  console.log("Server is running",port);
});
