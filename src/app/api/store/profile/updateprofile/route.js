import { NextResponse } from "next/server";

import DB from "@/db/db";
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(req){
    const body = await req.json();

    const token = req.cookies.get('token');
    if (!token) {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    try {
        const decoded = jwt.verify(token.value, SECRET_KEY);
        
        const user = await DB.user.findFirst({
          where: { email: decoded.email },
        });
    
        if (!user) {
          return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }

    const { firstname, lastname, phone } = body;
    const decoded = jwt.verify(token.value, SECRET_KEY);
    try {


        const updatedUser = await DB.user.update({
            where: {
                email: decoded.email
            },
            data: {
                firstname,
                lastname,
                phone
            }
        });

        return NextResponse.json({ user: updatedUser });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to update user" }, { status: 500 });
    }

}