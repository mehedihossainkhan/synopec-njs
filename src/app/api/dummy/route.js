import { NextResponse } from "next/server";
import DB from "@/db/db";
import  bcrypt from 'bcrypt';

export async function POST(req) {
    const body = await req.json();  // Parse the JSON from the request body
    console.log(body);

    const user = await DB.user.findFirst({
        where: {
            email: body.email,
        },
    });

    if (user) {
        console.log(user);
        const checkPassword = await bcrypt.compare(body.password, user.password);
        console.log(checkPassword);
        return NextResponse.json({ message: "User already exists" });
    }
    console.log('no user')
    return NextResponse.json({ message: "User does not exist" });
}