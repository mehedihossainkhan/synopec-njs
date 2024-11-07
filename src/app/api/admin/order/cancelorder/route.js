import { NextResponse } from "next/server";
import DB from "@/db/db";
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;

export async function GET(req) {

    const { searchParams } = new URL(req.url);
    const order_id = searchParams.get('id');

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
        
        if (!user.isadmin) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }

    try {
        
        const order = await DB.order.update({
            where: { 
                order_id: order_id      
             },
            data: {
                status: "cancelled"
            }
        });

        return NextResponse.json({ order });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to update order" }, { status: 500 });
    }

}