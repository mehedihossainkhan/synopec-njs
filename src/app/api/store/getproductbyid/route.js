import { NextResponse } from 'next/server';
import DB from '@/db/db';

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    try {
        // fetch product from the database
        const productWithDetails = await DB.product.findUnique({
            where: {
              product_id: parseInt(id),
            },
            include: {
              product_data: {
                
                select: {
                  name: true,
                  method: true,
                  results: true,
                },
              },
              product_specification: {
                select: {
                  name: true,
                  value: true,
                },
              },
            },
          });

        if (!productWithDetails) {
            return NextResponse.json({
                success: false,
                message: "Product not found",
            });
        }

        return NextResponse.json({
            success: true,
            product: productWithDetails
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message
        });
    }
}