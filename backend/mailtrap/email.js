import { VERIFICATION_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE } from "./emailTemplates.js";
import { client, sender } from "./mailtrap.config.js";

export const sendVerificationEmail = async (email, verificationToken)=>{
    const recipients = [
      {
        email: email,
      }
    ];

    try{
        const response = await client.send({
            from: sender,
            to: recipients,
            subject: "You are awesome!",
            html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
            category: "Verification email",
          })
    }
    catch(error){
        console.log(`Error sending verification email: ${error}`)
        throw new Error(`Error sending verification email: ${error}`)
    }
}

export const sendPasswordResetEmail = async(email , resetUrl)=>{
  const recipients = [
    {
      email: email,
    }
  ];

  try{
      const response = await client.send({
          from: sender,
          to: recipients,
          subject: "Reset password",
          html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetUrl),
          category: "Verification email",
        })
  }
  catch(error){
      console.log(`Error sending verification email for reset password: ${error}`)
      throw new Error(`Error sending verification email for reset password: ${error}`)
  }
}

export const sendResetSuccessfullyEmail = async(email)=>{
  const recipients = [
    {
      email: email,
    }
  ];

  try{
      const response = await client.send({
          from: sender,
          to: recipients,
          subject: "Reset successfull password",
          html: PASSWORD_RESET_SUCCESS_TEMPLATE,
          category: "Verification email",
        })
  }
  catch(error){
      console.log(`Error sending verification email for reset password: ${error}`)
      throw new Error(`Error sending verification email for reset password: ${error}`)
  }
}

