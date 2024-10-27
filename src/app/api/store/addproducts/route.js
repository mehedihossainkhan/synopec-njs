import { NextResponse } from "next/server";


export async function POST(req) {
    const body = await req.json();
    const { name, price, description, image } = body;
    
    // Add your code here
    
    return NextResponse.json({ message: "Product added" }, { status: 200 });
    }