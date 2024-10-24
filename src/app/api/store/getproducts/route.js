import { NextRequest, NextResponse } from "next/server";
import { Next } from "react-bootstrap/esm/PageItem";

export async function GET(req){
    // get query 
    const { searchParams } = new URL(req.url);
    const instock = searchParams.get('instock');
    const outstock = searchParams.get('outstock');
    const category = searchParams.get('category');
    const type = searchParams.get('type');

    let query = {};
    
    if (instock === 'true' && outstock === 'false'){
        query.instock = true;
    } else if (instock === 'false' && outstock === 'true'){
        query.instock = false;
    }
    
    if(category){
        query.category = category.split(',');
    }
    if(type){
        query.type = type.split(',');
    }


    try{
        //fetch products from the database
        const products = [
            {
                id: 1,
                name: "Product 1",
                price: 100,
                type: "Car Engine Oils",
                category: "Semi Synthetic",
                capacity: "1L",
                image: '/img/thumb/thumb-37.png',
                instock: true
            },
            {
                id: 2,
                name: "Product 2",
                price: 200,
                type: "Motorcycle Engine Oils",
                category: "Mineral",
                capacity: "1L",
                image: '/img/thumb/thumb-37.png',
                instock: false
            },
            {
                id: 3,
                name: "Product 3",
                price: 300,
                type: "Bus/ Truck Engine Oils",
                category: "Semi Synthetic",
                capacity: "1L",
                image: '/img/thumb/thumb-37.png',
                instock: true
            },
            {
                id: 4,
                name: "Product 4",
                price: 400,
                type: "Generator Engine Oils",
                category: "Mineral",
                capacity: "1L",
                image: '/img/thumb/thumb-37.png',
                instock: true
            }
        ];
        let filteredProducts = products;
        if (query.category && query.category.length > 0) {
            filteredProducts = filteredProducts.filter(product =>
                query.category.includes(product.category)
            );
        }
        if (query.type && query.type.length > 0) {
            filteredProducts = filteredProducts.filter(product =>
                query.type.includes(product.type)
            );
        }

        // Calculate in-stock and out-of-stock counts based on filtered products (before applying stock filter)
        const instockCount = filteredProducts.filter(product => product.instock === true).length;
        const outstockCount = filteredProducts.filter(product => product.instock === false).length;

        // Finally, apply the instock filter if it exists
        if (query.instock !== undefined) {
            filteredProducts = filteredProducts.filter(product => product.instock === query.instock);
        }

        return NextResponse.json({
            success: true,
            products: filteredProducts,
            instock: instockCount,
            totalProducts: instockCount + outstockCount,
            searchParams: query
        });
    } catch (error){
        return NextResponse.json({
            success: false,
            message: error.message
        });
    }
}