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

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (
      adminEmail &&
      adminPassword &&
      email.toLowerCase().trim() === adminEmail &&
      password === adminPassword
    ) {
      const token = await generateToken("admin", "admin")

      return Response.json(
        {
          success: true,
          message: "Admin Login Successfully!",
          user: {
            id: "admin",
            name: "Admin",
            email: adminEmail,
            role: "admin",
          },
        },
        {
          status: 200,
          headers: {
            "Set-Cookie": `auth-token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
          },
        },
      );
    }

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

    if (!validePassword) {
      return Response.json(
        {
          success: false,
          message: "Invalid Email or Password!",
        },
        { status: 400 },
      );
    }

    const token = await generateToken(user._id.toString(), "user");

    return Response.json(
      {
        success: true,
        message: "Login Successfully!",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: "user",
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
