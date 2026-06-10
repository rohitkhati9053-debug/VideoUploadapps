import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = body?.email?.trim().toLowerCase();
    const password = body?.password?.trim();

    // Required fields validation
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and password are required",
          
        },
        {
          status: 400,
        }
      );
    }

    // Email validation
     const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid email address",
        },
        {
          status: 400,
        }
      );
    }

    // Password validation
    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error: "Password must be at least 8 characters long",
        },
        {
          status: 400,
        }
      );
    }

    await connectToDatabase();

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: "User already registered",
        },
        {
          status: 409,
        }
      );
    }

    // Password hashing will happen in User model middleware
    const user = await User.create({
      email,
      password,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        user: {
          id: user._id,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error: unknown) {
    console.error("Registration Error:", error);
    const typedError = error as {
      code?: number;
      name?: string;
      errors?: Record<string, { message?: string }>;
    };

    // Mongo duplicate key error
    if (typedError.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          error: "Email already exists",
        },
        {
          status: 409,
        }
      );
    }

    // Mongoose validation error
    if (typedError.name === "ValidationError" && typedError.errors) {
      return NextResponse.json(
        {
          success: false,
          error: Object.values(typedError.errors)
            .map((err) => err.message || "Invalid value")
            .join(", "),
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}
