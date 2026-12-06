
import { connectDB } from "@/lib/database";
import { registerSchema } from "@/lib/validations/auth";
import User from "@/models/User";
import { hashPassword } from "@/lib/auth/password";
import { generateToken } from "@/lib/auth/token";

import { z } from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = registerSchema.safeParse(body);

    if (!result.success) {
      const flat = z.flattenError(result.error);

      return Response.json(
        {
          success: false,
          message: "Invalid Input",
          errors: flat.fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, password } = result.data;

    await connectDB();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return Response.json(
        {
          success: false,
          message: "User already registered!",
        },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = await generateToken(user._id.toString());

    return Response.json(
      {
        success: true,
        message: "User Registered Successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
      {
        status: 201,
        headers: {
          "Set-Cookie": `auth-token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
        },
      }
    );

  } catch (error) {
    console.log("Something went wrong:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong!",
      },
      { status: 500 }
    );
  }
}
