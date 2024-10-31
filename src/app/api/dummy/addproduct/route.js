import { NextResponse } from "next/server";
import DB from "@/db/db";
export async function POST(req) {
    const body = await req.json();
    const {
        name,
        description,
        application,
        price,
        capacity,
        category,
        type,
        api_service_classnamification,
        acea_classnamification,
        oem_specifications,
        img_url,
    } = body;

    const floatPrice = parseFloat(price);
    try {
        const product = await DB.product.create({
            data: {
                name,
                description,
                application,
                price: floatPrice,
                capacity,
                category,
                type,
                api_service_classnamification,
                acea_classnamification,
                oem_specifications,
                img_url,
                createdat: new Date(),
                updatedat: new Date(),
            },
        });

        return NextResponse.json({message: "Product added successfully"}, {status: 200});
    } catch (error) {
        return NextResponse.json({message: error.message}, {status: 500});
    }

}