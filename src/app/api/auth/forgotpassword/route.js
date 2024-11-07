import { NextResponse } from "next/server";
import DB from "@/db/db";
import transporter from "@/mail/mail";
import bcrypt from "bcrypt";
function generateRandomPassword(length = 12) {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?/";
    let password = "";
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    
    return password;
}


export async function POST(req) {

    const body = await req.json();
    const { email } = body;

    try {
        const user = await DB.user.findFirst({
            where: { email },
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Generate a password
        const password = generateRandomPassword();
        const hashedPassword = await bcrypt.hash(password, 10);

        await DB.user.update({
            where: { email },
            data: {
                password: hashedPassword
            }
        });

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: email,
            subject: 'Password Reset',
            text: `Your new password is ${password}`,
        };

        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        });

        return NextResponse.json({ message: "Password reset successful" });
    }
    catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to reset password" }, { status: 500 });
    }
}


