import {User} from "../models/user.model.js"
import { sendWelcomEmail } from "./sendWelcomEmail.js"

export const sendWelcomeEmail = async (email, name)=>{
    try{
        const user = await User.findOne({email})

        if(user.isVerified){
            sendWelcomEmail(email, name)
        }
    }
    catch(error){
        console.log(`User is not verified: ${error}`)
        throw new Error(`User is not verified: ${error}`)
    }
}
