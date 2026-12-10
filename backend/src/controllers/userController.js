import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import {sendEmailOTP} from '../service/sendEmail.js';
const signup = async (req, res, next)=>{
    const body = req.body;

   const query = {
     $or : [
        {email:body.email},
        {username:body.username}
     ]
    }


    try {
        if(!body.email || !body.password || !body.username){
            throw new Error("Email, password and username are required");
        
    }
    const isExistUser = await User.findOne(query)
    if(isExistUser){
        throw new Error("User already exists with this email or username");
    }

    const userData = new User(body)
    const otpExpiry = Date.now() + 60000
    const otp = uuidv4().slice(0,4)
    const hashpassword = await bcrypt.hash(body.password, 10)
    userData.password = hashpassword
    User.otp = otp
    userData.otpExpiry = otpExpiry

    await userData.save()

    const returnSendOtp = await sendEmailOTP(userData.email, otp)

    console.log("OTP sent to email", returnSendOtp)
    

    return res.status(200).json({
        success: true,
        message: "User created successfully",
        data: userData
    })
    }catch (error) {    
        next(error.message)
    }

}
export default signup;