import nodemailer from "nodemailer"
import dotenv from "dotenv"

dotenv.config()

const emailConfig = {
    service : "gmail",
    auth: {
        user: process.env.PORTAL_EMAIL, 
        pass : process.env.PORTAL_PASSWORD
    }
}

async function sendEmailOTP (mail,otp) {

    const transpoter = nodemailer.createTransport(emailConfig)

    const mailOptions = {
        from : process.env.PORTAL_EMAIL,
        to : mail,
        subject : "OTP VERIFICATION",
        text: `your OPT is : ${otp}`       
    }
    try {
        await transpoter.sendMail(mailOptions)
        return `OTP SEND TO ${mail} vial email`
    } catch (error ){
        throw `Error sending opt to ${mail} via emal : ${error }`
    }
}
export default sendEmailOTP