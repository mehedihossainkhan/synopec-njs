import { NextResponse } from 'next/server';
import DB from "@/db/db";
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;
export async function GET(req) {
    // Get query parameters for pagination and filters
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10);

    // Calculate the offset for pagination
    const offset = (page - 1) * pageSize;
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
        console.log(user)
    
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
        // Fetch all orders with optional status filter and pagination
        const orders = await DB.order.findMany({
            where: status ? { status } : {}, // Apply status filter if provided
            skip: offset,
            take: pageSize,
            include: {
                user: {
                    select: {
                        firstname: true,
                        lastname: true,
                        email: true,
                        phone: true,
                    }
                },
                address: {
                    select: {
                        name: true,
                        phone: true,
                        district: true,
                        city: true,
                        address: true,
                        zip_code: true,
                        label: true,
                    }
                },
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
            orderBy: { createdat: 'desc' } // Optional: sort by creation date
        });

        // Count the total orders to return pagination metadata
        const totalOrders = await DB.order.count({
            where: status ? { status } : {}
        });
        const totalPages = Math.ceil(totalOrders / pageSize);

        // Respond with orders data and pagination info
        return NextResponse.json({
            orders,
            pagination: {
                page,
                pageSize,
                totalPages,
                totalOrders,
            }
        }, { status: 200 });
    
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to retrieve orders" }, { status: 500 });
    }
}
