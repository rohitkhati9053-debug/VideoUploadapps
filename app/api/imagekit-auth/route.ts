import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  try {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;
    if (!privateKey || !publicKey) {
      return Response.json({ error: "ImageKit is not configured" }, { status: 500 });
    }
    const authenticationParameter = getUploadAuthParams({
      privateKey,
      publicKey,
    });

    return Response.json({
      ...authenticationParameter,
      publicKey,
    });
  } catch {
    return Response.json(
      {
        error: "Authentication for ImageKit failed",
      },
      { status: 500 },
    );
  }
}
