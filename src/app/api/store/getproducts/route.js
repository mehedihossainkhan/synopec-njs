import { NextRequest, NextResponse } from "next/server";
import { Next } from "react-bootstrap/esm/PageItem";
import DB from "@/db/db";
export async function GET(req){
    // get query 
    const { searchParams } = new URL(req.url);
    const instock = searchParams.get('instock');
    const outstock = searchParams.get('outstock');
    const category = searchParams.get('category');
    const type = searchParams.get('type');

    let filter = {};
    
    if (instock === 'true' && outstock === 'false') {
        filter.instock = true;
    } else if (instock === 'false' && outstock === 'true') {
        filter.instock = false;
    }
    
    if (category) {
        filter.category = { in: category.split(',') };
    }
    if (type) {
        filter.type = { in: type.split(',') };
    }


    try{
        //fetch products from the database
        const products = await DB.product.findMany({
            where: filter
        });

        const instockCount = await DB.product.count({
            where: {
                ...filter,
                instock: true
            }
        })
        const outstockCount = await DB.product.count({
            where: {
                ...filter,
                instock: false
            }
        })
        
        return NextResponse.json({
            success: true,
            products: products,
            instock: instockCount,
            totalProducts: instockCount + outstockCount,
            searchParams: filter
        });
        
    } catch (error){
        return NextResponse.json({
            success: false,
            message: error.message
        });
    }
}