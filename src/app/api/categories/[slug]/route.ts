import { connectDB } from "@/lib/database"
import Product from "@/models/Product";


export async function GET (
    request: Request,
    {params} : {params: Promise<{slug: string}>}
) {
    try{

        const {slug} = await params;

        await connectDB()

        const products = await Product.find({category : slug});

        if(!products){
            return Response.json({
                sucess: false,
                message: `Products Not Found, With categoty: ${slug}`
            }, {status: 404})
        }

        return Response.json({
            success: true,
            message: `Product Found by categoty: ${slug}`,
            products: products
        })

    }catch(error : any){
        return Response.json({
            success: false,
            message: "Something went wrong!",
            error: error
        },{status: 500})
    }
}