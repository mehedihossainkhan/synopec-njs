import { NextResponse } from "next/server";
import DB from "@/db/db";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET;

export async function GET(req) {
    const token = req.cookies.get("token");

    // Check if the user is authenticated
    if (!token) {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    try {
        // Verify the token
        const decoded = jwt.verify(token.value, SECRET_KEY);

        // Fetch the user from the database
        const user = await DB.user.findUnique({
            where: { email: decoded.email },
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Check if the user is an admin
        if (!user.isadmin) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        // Check query parameters for specific admin email
        const url = new URL(req.url);
        const emailQuery = url.searchParams.get("email");

        let admins;

        // Fetch a specific admin if email is provided, otherwise fetch all admins
        if (emailQuery) {
            admins = await DB.user.findFirst({
                where: {
                    email: emailQuery,
                    isadmin: true,
                },
                select: {
                    firstname: true,
                    lastname: true,
                    email: true,
                    phone: true,
                    createdat: true,
                    updatedat: true,
                },
            });

            if (!admins) {
                return NextResponse.json({ message: "Admin not found" }, { status: 404 });
            }
        } else {
            admins = await DB.user.findMany({
                where: {
                    isadmin: true,
                },
                select: {
                    firstname: true,
                    lastname: true,
                    email: true,
                    phone: true,
                    createdat: true,
                    updatedat: true,
                },
            });
        }

        return NextResponse.json({ admins }, { status: 200 });
    } catch (err) {
        console.error("Token verification error:", err.message);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }
}
