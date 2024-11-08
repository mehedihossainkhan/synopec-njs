import { NextResponse } from "next/server";
import DB from "@/db/db"

export async function POST(req) {
    
    try {
      const {
        name,
        description,
        application,
        price,
        discount,
        capacity,
        category,
        type,
        instock,
        img_url,
        product_data,
        product_specifications,
      } = await req.json();
  
      // Start a Prisma transaction
      const [newProduct] = await DB.$transaction([
        // 1. Create the new product
        DB.product.create({
          data: {
            name,
            description,
            application,
            price: parseFloat(price),
            discount: discount ? parseFloat(discount) : 0,
            capacity,
            category,
            type,
            instock: instock === "true" || instock === true,
            img_url,
            createdat: new Date(),
            updatedat: new Date(),
          },
        }),
      ]);
  
      // 2. Prepare data for product_data and product_specifications
      const productDataEntries = product_data?.map((data) => ({
        product_id: newProduct.product_id,
        name: data.name,
        method: data.method,
        results: data.results,
      })) || [];
  
      const productSpecEntries = product_specifications?.map((spec) => ({
        product_id: newProduct.product_id,
        name: spec.name,
        value: spec.value,
      })) || [];
  
      // 3. Insert product_data and product_specifications using a transaction
      await DB.$transaction([
        productDataEntries.length > 0
          ? DB.product_data.createMany({ data: productDataEntries })
          : Promise.resolve(),
        productSpecEntries.length > 0
          ? DB.product_specification.createMany({ data: productSpecEntries })
          : Promise.resolve(),
      ]);
  
      return NextResponse.json({ message: "Product created" }, { status: 200 });
    } catch (error) {
      console.error("Error creating product:", error);
      return NextResponse.json({ message: "Failed to create product" }, { status: 500 });
    }
  }
  