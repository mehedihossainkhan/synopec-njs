import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import DB from "@/db/db";

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(req) {
  const body = await req.json();
  const { email, password } = body;

  console.log("new login request")
  console.log(body)
  const user = await DB.user.findFirst({
    where: { email },
  });

  if (!user) {
    // Return 404 status if the user does not exist
    return NextResponse.json({ message: "User does not exist" }, { status: 404 });
  }

  const checkPassword = await bcrypt.compare(password, user.password);
  
  if (!checkPassword) {
    // Return 401 status for incorrect credentials
    return NextResponse.json({ message: "Incorrect credentials" }, { status: 401 });
  }

  // Create a JWT token for successful login
  const token = jwt.sign(
    { id: user.id, email: user.email, isAdmin: user.isAdmin },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  console.log("token", token);

  // Set the JWT as an HTTP-only cookie in the response
  const response = NextResponse.json({ message: "Logged in" }, { status: 200 });
  response.cookies.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60,  // 1 hour
    path: '/',
  });

  return response;
}
