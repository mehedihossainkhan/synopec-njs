import { NextResponse } from "next/server";
import DB from "@/db/db";
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(req){
    const body = await req.json();
    let user_id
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
        user_id = user.user_id
        
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }

    const { order_id } = body;

    try {
        const order = await DB.order.findFirst({
            where: {
                order_id,
                user_id
            }
        });

        if (!order) {
            return NextResponse.json({ message: "Order not found" }, { status: 404 });
        }

        // open a transaction

        const updatedOrder = await DB.$transaction(async (db) => {
            // delete order items
            await db.order_item.deleteMany({
                where: {
                    order_id
                }
            });

            // delete order
            const deletedOrder = await db.order.delete({
                where: {
                    order_id
                }
            });

            return deletedOrder;
        });

        if (!updatedOrder) {
            return NextResponse.json({ message: "Failed to cancel order" }, { status: 500 });
        }

        

        return NextResponse.json({ order: updatedOrder });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to cancel order" }, { status: 500 });
    }

}
