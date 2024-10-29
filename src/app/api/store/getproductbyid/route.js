import { NextResponse } from 'next/server';
import DB from '@/db/db';

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    try {
        // fetch product from the database
        const product = await DB.product.findUnique({
            where: {
                product_id: parseInt(id)
            }
        });

        return NextResponse.json({
            success: true,
            product: product
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message
        });
    }
}