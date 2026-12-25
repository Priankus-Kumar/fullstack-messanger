import express from "express";
import cookieParser from "cookie-parser"
import AuthRoute from "../routes/Auth.route.js"
const app = express();

app.use(express.json())
app.use(cookieParser())

app.use("/api/v1/auth",AuthRoute)


export default app;