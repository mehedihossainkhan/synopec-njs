import { NextResponse } from "next/server"; // Import NextResponse
import DB from "@/db/db"; // Ensure the path is correct

export async function POST(req) {
    const body = await req.json();
    const { name, phone, district, city, address_id, zip_code, note, label, user_id } = body;

    try {
        // Ensure user_id is provided
        if (!user_id) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        // Create a new address entry in the database
        const newAddress = await DB.address.create({
            data: {
                name,
                phone,
                district,
                city,
                address_id, // Ensure this is provided
                zip_code,
                note,
                label,
                user_id,
                createdAt: new Date(), // Use camelCase for consistency
                updatedAt: new Date(),
            },
        });

        return NextResponse.json(newAddress, { status: 201 });
    } catch (error) {
        console.error("Error adding address:", error); // Log the error for debugging
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
