import { NextResponse } from "next/server";
import DB from "@/db/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(req) {
    const token = req.cookies.get('token');

    // Check if the user is authenticated
    if (!token) {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    try {
        // Verify the token
        const decoded = jwt.verify(token.value, SECRET_KEY);

        // Fetch the user from the database
        const user = await DB.user.findFirst({
            where: { email: decoded.email },
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Check if the user is an admin
        if (!user.isadmin) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }
    } catch (err) {
        console.error("Token verification error:", err.message);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }

    // Parse the request body
    const body = await req.json();
    const { firstname, lastname, email, phone, password } = body;

    try {
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const existingUser = await DB.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json({ message: "Email is already registered" }, { status: 409 });
        }
        // Create the new admin user
        const newUser = await DB.user.create({
            data: {
                firstname: firstname,
                lastname: lastname,
                email: email,
                phone: phone,
                password: hashedPassword,
                isadmin: true,
                createdat: new Date(),
                updatedat: new Date(),
            },
        });

        return NextResponse.json({ message: "Account Created Successfully" }, { status: 200 });
    } catch (error) {

        console.error("Database error:", error.message);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
