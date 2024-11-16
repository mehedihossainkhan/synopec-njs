import { NextResponse } from "next/server";
import DB from "@/db/db"
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(req) {
  const token = req.cookies.get('token');   

  if (!token) {
      return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }
  
  try {
    const decoded = jwt.verify(token.value, SECRET_KEY);
    
    // Fetch the complete user information from the database if needed
    const user = await DB.user.findFirst({
      where: { email: decoded.email }, // Assuming decoded.id holds the user's ID
    });
    console.log(user)

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    
    if (!user.isadmin) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
    }
  } catch (err) {
      console.error(err);
      return NextResponse.json({ message: "Invalid token" }, { status: 403 });
  }

    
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
  