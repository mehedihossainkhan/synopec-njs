import { NextResponse } from "next/server";
import DB from "@/db/db";
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(req){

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

    const { product_id, price, discount, instock } = await req.json();

    console.log(product_id, price, discount, instock);
    if (!product_id || !price || !discount) {
        return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    try {
        const product = await DB.product.update({
            where: { product_id },
            data: {
                price,
                discount,
                instock,
            }
        });

        return NextResponse.json({ message: "Product updated" }, { status: 200 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Failed to update product" }, { status: 500 });
    }

}