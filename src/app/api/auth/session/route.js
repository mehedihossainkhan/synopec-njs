// /app/api/auth/session/route.js
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import DB from "@/db/db"; // Ensure you have access to your database
import Email from 'next-auth/providers/email';

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';

export async function GET(req) {
  const token = req.cookies.get('token'); // Use NextResponse to access cookies
  console.log(token);
  if (!token) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token.value, SECRET_KEY);
    
    // Fetch the complete user information from the database if needed
    const user = await DB.user.findFirst({
      where: { user_id: decoded.id }, // Assuming decoded.id holds the user's ID
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Return the user data along with the session confirmation
    console.log(user);
    return NextResponse.json({ 
        email: user.email,
        isAdmin: user.isadmin,
        id: user.user_id,
        firstname: user.firstname,
        lastname: user.lastname,
        phone: user.phone,
     }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Invalid token" }, { status: 403 });
  }
}
