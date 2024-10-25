import { NextResponse } from "next/server";
import DB from "@/db/db";
//import bcrypt
import bcrypt from 'bcrypt';

export async function POST(req) {
    const body = await req.json();  // Parse the JSON from the request body
    const { email, password } = body;

    const user = await DB.user.findFirst({
        where: {
            email: email,
        },
    });

    

    if (user) {
        const checkPassword = await bcrypt.compare(password, user.password);
    
        if (checkPassword) {
            return NextResponse.json({ message: "logged in" });
        } else {
            return NextResponse.json({ message: "incorrect credentials" });
        }
    } else {
        return NextResponse.json({ message: "User does not exist" });
    }
    
}