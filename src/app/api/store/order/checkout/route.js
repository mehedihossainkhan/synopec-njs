import { NextResponse } from "next/server";
import DB from "@/db/db";
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';
import jwt from 'jsonwebtoken';

export async function POST (req) {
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

        const body = await req.json();
        const { addressid, items, discount, shipping } = body;

        if (items.length === 0) {
            return NextResponse.json({ message: "No items in the cart" }, { status: 400 });
        }

        if (items.some(item => !item.product_id || !item.quantity || !item.price)) {
            return NextResponse.json({ message: "Invalid item data" }, { status: 400 });
        }


        const result = await DB.$transaction(async (prisma) => {
            // Create a new order record
            const order = await prisma.order.create({
                data: {
                    user_id: user.user_id,  // Link the order to the logged-in user
                    address_id: addressid,   // Address ID for the order
                    total_price: items.reduce((sum, item) => sum + item.price * item.quantity, 0) + shipping - discount,  // Calculate the total price
                    discount: discount,      // Discount applied
                    shipping_fee: shipping,      // Shipping cost
                    status: 'pending',       // Set the status of the order
                    createdat: new Date(),
                    updatedat: new Date(),
                },
            });

            // Create the associated order items
            const orderItems = items.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
                price: item.price,
                order_id: order.order_id,  // Link to the created order
            }));

            // Insert the order items
            await prisma.order_item.createMany({
                data: orderItems,
            });

            await prisma.cart.deleteMany({ // Delete the cart items
                where: {
                    user_id: user.user_id,
                },
            });

            return order; // Returning the order object for potential further use
        });

        if (!result) {
            return NextResponse.json({ message: "Failed to place order" }, { status: 500 });
        }

        return NextResponse.json("Order Placed", { status: 200 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Invalid token" }, { status: 403 });
    }
}