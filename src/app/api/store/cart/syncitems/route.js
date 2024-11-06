import { NextResponse } from "next/server";
import DB from "@/db/db";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "your-secret-key";

export async function POST(req) {
  const token = req.cookies.get("token");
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

    const { productid, quantity } = await req.json();

    const cartItem = await DB.cart.findFirst({
      where: { user_id: user.user_id, product_id: productid },
    });

    if (quantity === 0) {
      // Delete cart item if quantity is 0
      if (cartItem) {
        await DB.cart.delete({
          where: { cart_item_id: cartItem.cart_item_id },
        });
      }
      return NextResponse.json({ message: "Item removed from cart" }, { status: 200 });
    } else {
      // Update existing item or create new item if quantity is not 0
      if (cartItem) {
        await DB.cart.update({
          where: { cart_item_id: cartItem.cart_item_id },
          data: { quantity },
        });
      } else {
        await DB.cart.create({
          data: {
            user_id: user.user_id,
            product_id: productid,
            quantity,
          },
        });
      }
      return NextResponse.json({ message: "Cart updated" }, { status: 200 });
    }
  } catch (err) {
    console.error("Error updating cart:", err);
    return NextResponse.json({ message: "Failed to update cart" }, { status: 500 });
  }
}

