
import express from "express"
import {signup , login, logout, verifyEmail, forgetPassword, resetPassword} from "../controller/auth.controller.js"

const router = express.Router();

router.post("/signup", signup)

router.post("/verify", verifyEmail)

router.post("/login", login)

router.post("/logout", logout)

router.post("/forgetPassword", forgetPassword)

router.post("/reset-password/:token", resetPassword)

export default router

