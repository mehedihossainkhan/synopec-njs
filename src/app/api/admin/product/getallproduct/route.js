import { NextResponse } from 'next/server';
import DB from "@/db/db";
import jwt from 'jsonwebtoken';
import { includes, update } from 'lodash';
const SECRET_KEY = process.env.JWT_SECRET;
export async function GET(req) {
    // Get query parameters for pagination and filters
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const type = searchParams.get('type');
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
        const products = await DB.product.findMany({
            where: {
                category: category ? { equals: category } : {},
                type: type ? { equals: type } : {},
            },
            select:{
                product_id: true,
                name: true,
                price: true,
                discount: true,
                category: true,
                type: true,
                instock: true,
                img_url: true,
                createdat: true,
                updatedat: true,
            },
            skip: offset,
            take: pageSize,
        });

        // Count the total orders to return pagination metadata
        const totalProducts = await DB.product.count({
            where: {
                category: category ? { equals: category } : {},
                type: type ? { equals: type } : {},
            }
        });
        const totalPages = Math.ceil(totalProducts / pageSize);

        // Respond with orders data and pagination info
        return NextResponse.json({
            products,
            pagination: {
                page,
                pageSize,
                totalPages,
                totalProducts,
            }
        }, { status: 200 });
    
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to retrieve orders" }, { status: 500 });
    }
}
