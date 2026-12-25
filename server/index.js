import app from "./src/app/app.js";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.config.js";

dotenv.config();

const port = process.env.PORT;

connectDB();

app.listen(port, () => {
  console.log("Server is running",port);
});
