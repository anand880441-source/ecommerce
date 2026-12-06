import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { connectDB } from "@/lib/database";
import User from "@/models/User";

export async function GET() {
  try {
    const userId = await getCurrentUser();

    if (!userId) {
      return Response.json(
        {
          seccess: false,
          message: "Unauthorized! Please login first.",
        },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findById(userId).select("-passwordHash");

    if (!user) {
      return Response.json(
        {
          success: false,
          message: "User not found!",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Something went wrong!", error);
    return Response.json(
      {
        success: false,
        message: "Somethig went wrong!",
      },
      { status: 500 },
    );
  }
}
