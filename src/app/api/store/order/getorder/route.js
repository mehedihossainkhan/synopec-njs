import { NextResponse } from "next/server";
import DB from "@/db/db";
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';
import jwt from 'jsonwebtoken';
import { orderBy } from "lodash";

export async function GET(req) {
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
        console.log(user);
        const orders = await DB.order.findMany({
            where: {
                user_id: user.user_id,
            },
            include: {
                order_item: {
                    select: {
                        quantity: true,
                        price: true,
                        product: {
                            select: {
                                name: true,
                                img_url: true,
                                category: true,
                                capacity: true,
                            }
                        },
                    }
                }
            },
            orderBy: {
                createdat: 'desc'
            }
        });

        console.log(orders);


        return NextResponse.json(orders, { status: 200 });
    
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }

}
