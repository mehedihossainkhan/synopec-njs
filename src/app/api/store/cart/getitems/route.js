import { NextResponse } from "next/server";
import DB from "@/db/db";
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';
import jwt from 'jsonwebtoken';

export async function GET (req) {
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

        const cartProducts = await DB.cart.findMany({
            where: { user_id: user.user_id },
            include: { product: {
                select: { product_id: true, name: true, price: true, discount:true, img_url: true, capacity: true, category: true, instock: true}
            } }
        });
        const response = cartProducts.map((product) => {
            return {
                product_id: product.product_id,
                name: product.product.name,
                price: product.product.price,
                discount: product.product.discount,
                img_url: product.product.img_url,
                capacity: product.product.capacity,
                category: product.product.category,
                instock: product.product.instock,
                quantity: product.quantity
            }
        });

        return NextResponse.json(response, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }
}