import {User} from "../models/user.model.js"
import bcrypt from "bcryptjs"
import generateTokenAndSetCookie from "../utils/generateTokenAndSetCookie.js"
import {sendVerificationEmail, sendPasswordResetEmail, sendResetSuccessfullyEmail} from "../mailtrap/email.js"
import {sendWelcomeEmail} from "../mailtrap/welcomeEmail.js"
import crypto from "crypto"



export const signup = async (req, res) =>{
    const {email, password, name} = req.body

    try{
        if (!email || !password || !name){
            throw new Error("All fields are required")
        }
        const userAlreadyExists = await User.findOne({email});
        if(userAlreadyExists){
            return res.status(404).json({success: false, message: "User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

        const user = new User({
            email,
            password: hashedPassword,
            name,
            verificationToken,
            verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
        })

        await user.save();
        generateTokenAndSetCookie(res, user._id);

        await sendVerificationEmail(user.email, verificationToken)

        res.status(201).json({
            success: true,
            message: "User created successully",
            user: {
                ...user._doc,
                password: undefined,
            },
        });

    }
    catch (err){
        return res.status(400).json({success: false, message: err.message})
    }
}

export const verifyEmail = async (req, res) =>{
    const {code} = req.body;

    try{
        const user = await User.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: {$gt : Date.now()}
        })

        if(!user){
            return res.status(400).json({success: false, message: "Invalid token or expired verification code"})
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;
        await user.save()

        await sendWelcomeEmail(user.email, user.name)

        res.json({success: true, message: "Verification successful"})
    }
    catch(error){
        res.json({success: false, message: "Error"})
    }
}

export const login = async (req, res) =>{
    const { email, password } = req.body;
    try {
        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({success: false, message: "Invalid credentials"})
        }
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid){
            return res.status(400).json({success: false, message: "Invalid credentials"})
        }
        generateTokenAndSetCookie(res, user._id)

        user.lastLogin = new Date()
        await user.save();

        res.status(200).json({success: true, message: "Logged in successfully", user: {
            ...user._doc,
            password: undefined
        }})

    }
    catch (error){
        console.log("Error in Login: ", error );
        return res.status(400).json({success: false, message: error.message});
    }
}
export const logout = async (req, res) =>{
    res.clearCookie("token")
    res.status(201).json({success: true, message: "Loged out successfuly"})
}

export const forgetPassword = async (req, res) =>{

    const {email} = req.body

    try{
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({success: false, message: "User not found"});
        }

        const resetToken = crypto.randomBytes(20).toString("hex");
        const resetExpiresAt = Date.now() + 1 * 60 * 60 * 1000;

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpiresAt = resetExpiresAt;

        await user.save()

        await sendPasswordResetEmail(user.email, `http://localhost:3000/api/auth/reset-password/${resetToken}`)

        return res.status(200).json({success: true, message: "Reset password email verification sent successfully"})
    }
    catch(error){

    }
}

export const resetPassword = async (req, res) =>{
    const {token} = req.params
    const {password} = req.body
    //console.log(password)

    try{
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpiresAt: {$gt: Date.now()}
        })

        //console.log(user)

        if(!user){
            res.status(400).json({success: false, message: "Token Expired"})
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;

        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined

        await user.save()

        await sendResetSuccessfullyEmail(user.email)

        res.status(201).json({success: true, message: "Password reset successfully", user: {
            ...user._doc,
            password: undefined
        }})
    }
    catch (error){
        return res.status(400).json({success: false, message: error.message})
    }
}

