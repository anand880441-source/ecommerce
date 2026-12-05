import { connectDB } from "../../../lib/database";
import Product from "../../../models/Product";

export const GET = async () => {
  try {
    await connectDB();
    const products = await Product.find({});

    return Response.json(
      {
        success: true,
        count: products.length,
        products,
      },
      { status: 200 },
    );
  } catch (error: any) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
};



export const POST = async (request: Request) => {
  try {
    const body = await request.json();

    const items = Array.isArray(body) ? body : [body];

    if (items.length === 0) {
      return Response.json(
        { success: false, message: "Request body cannot be empty." },
        { status: 400 },
      );
    }

    const isValid = items.every(
      (item) =>
        item.name &&
        item.description &&
        item.price !== undefined &&
        item.category &&
        item.image,
    );

    if (!isValid) {
      return Response.json(
        {
          success: false,
          message: "All fields are required for every product!",
        },
        { status: 400 },
      );
    }

    await connectDB();

    const newProducts = await Product.insertMany(body);

    return Response.json(
      {
        sucess: true,
        message: "Products added Sucessfully!!",
        Products: newProducts,
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Error creating product:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to create product",
        error: error.message,
      },
      { status: 500 },
    );
  }
};
