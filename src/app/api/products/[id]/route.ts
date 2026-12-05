import { connectDB } from "@/lib/database";
import Product from "@/models/Product";

export const GET = async (
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;

    await connectDB();

    const product = await Product.findById(id);

    if (!product) {
      return Response.json(
        { success: false, message: "Product not found" },
        { status: 404 },
      );
    }

    return Response.json(
      {
        success: true,
        product,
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
