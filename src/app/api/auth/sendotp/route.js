import { NextResponse } from "next/server";
import DB from "@/db/db";
import nodemailer from 'nodemailer';

export async function POST(req) {
    const body = await req.json();
    const {email} = body;

    try{
        const user = await DB.user.findFirst({
            where: {email},
        });
    
        if (user) {
            return NextResponse.json({message: "User already exists"}, {status: 409});
        }
    
        // Generate a 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000);

        const otpString = otp.toString();
        console.log(otp);
        const otpData = await DB.otp.findFirst({
            where: {email},
        });
        console.log(otpData);
        if (otpData) {
            await DB.otp.delete({
                where: {
                    otp_id: otpData.otp_id
                },
                
            });
        }

        
        await DB.otp.create({
            data: {
                email,
                code: otpString,
                expireat: new Date(new Date().getTime() + 10 * 60000),
            },
        });

        // Send the OTP to the user's email
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: email,
            subject: 'OTP for account verification',
            text: `Your OTP is ${otpString}`,
      
        };
        
        transporter.sendMail(mailOptions, function(error, info){
            if (error) {
              console.log(error);
            } else {
              console.log('Email sent: ' + info.response);
            }
        });

        return NextResponse.json({message: "OTP sent successfully"}, {status: 200});
    } catch (error) {
        return NextResponse.error({message: error.message}, {status: 500});
    }
}