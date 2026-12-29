import express from "express"
import { login, logout, signup, getMe, Refresh } from "../controller/auth.controller.js"
import {Authenticate} from "../middleware/Auth.middleware.js"
const router=express.Router()


router.post("/register",signup)
router.post("/login",login)
router.post("/logout",logout)
router.get("/getme",Authenticate,getMe)
router.get("/refresh",Refresh)
export default router