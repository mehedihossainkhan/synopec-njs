import { NextResponse } from "next/server";
import DB from "@/db/db";
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';
import jwt from 'jsonwebtoken';


export async function POST(req) {
    const token = req.cookies.get('token'); // Use NextResponse to access cookies
    if (!token) {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    try {
        const decoded = jwt.verify(token.value, SECRET_KEY);
        
        // Fetch the complete user information from the database if needed
        const user = await DB.user.findFirst({
          where: { email: decoded.email }, // Assuming decoded.id holds the user's ID
        });
    
        if (!user) {
          return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const data = await req.json();
        const address = await DB.address.create({
            data: {
                name: data.name,
                phone: data.phone,
                district: data.district,
                city: data.city,
                address: data.address,
                zip_code: data.zip_code,
                note: data.note,
                label: data.label,
                user_id: user.user_id,
                createdat: new Date(),
                updatedat: new Date()
            }
        });

        if (!address) {
            return NextResponse.json({ message: "Address not added" }, { status: 500 });
        }

        return NextResponse.json({ message: "Address added" }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }
}