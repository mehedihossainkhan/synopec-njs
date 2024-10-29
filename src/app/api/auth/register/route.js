import { NextResponse } from "next/server";
import DB from "@/db/db";
import bcrypt from "bcrypt";

export async function POST(req) {
    const body = await req.json();
    const {firstName, lastName, email, phone, otp, password} = body;

    console.log(body);
    try{
        const otpData = await DB.otp.findFirst({
            where: {email},
        });

        if (!otpData) {
            return NextResponse.json({message: "OTP not sent"}, {status: 404});
        }

        if (otpData.code !== otp) {
            return NextResponse.json({message: "Invalid OTP"}, {status: 401});
        }

        if (new Date() > otpData.expireat) {
            return NextResponse.json({message: "OTP expired"}, {status: 401});
        }

        await DB.otp.delete({
            where: {
                otp_id: otpData.otp_id,
            },
        });
        
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await DB.user.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                email: email,
                phone: phone,
                password: hashedPassword,
                createdat: new Date(),
                updatedat: new Date(),
            },
        });
    

        return NextResponse.json({message: "Account Created Successfully"}, {status: 200});
    } catch (error) {
        return NextResponse.json({message: error.message}, {status: 500});
    }
}