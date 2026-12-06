import { verifyPassword } from "@/lib/auth/password";
import { generateToken } from "@/lib/auth/token";
import { connectDB } from "@/lib/database";
import { loginSchema } from "@/lib/validations/auth";
import User from "@/models/User";
import z from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = loginSchema.safeParse(body);

    if (!result.success) {
      const flat = z.flattenError(result.error);

      return Response.json(
        {
          success: false,
          message: "Invalid Input!",
          errors: flat.fieldErrors,
        },
        { status: 400 },
      );
    }

    const { email, password } = result.data;

    await connectDB();

    const user = await User.findOne({ email });

    if (!user) {
      return Response.json(
        {
          success: false,
          message: "User not Found!",
        },
        { status: 401 },
      );
    }

    const validePassword = await verifyPassword(password, user.password);

    const token = await generateToken(user._id.toString());

    if (!validePassword) {
      return Response.json(
        {
          success: false,
          message: "Invalid Email or Password!",
        },
        { status: 400 },
      );
    }

    return Response.json(
      {
        success: true,
        message: "Login Successfully!",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
      {
        status: 200,
        headers: {
          "Set-Cookie": `auth-token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
        },
      },
    );
  } catch (error) {
    console.log(`Something went wrong: ${error}`);
    return Response.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
