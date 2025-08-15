import crypto from "crypto";

import {type NextRequest, NextResponse} from "next/server";

import {createShared} from "@/db/models/shared/shared.model";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const {code, language, theme} = body as {
      code: string;
      language: string;
      theme: string;
    };

    const forwardedFor = request.headers.get("x-forwarded-for");
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const ip: string = forwardedFor ? forwardedFor.split(",")[0] : "unknown";

    const sharedId = crypto.randomBytes(16).toString("base64url");

    await createShared({
      sharedId,
      code,
      language,
      theme,
      ip,
      userAgent: request.headers.get("user-agent") ?? "",
    });

    return NextResponse.json({success: true, sharedId});
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error on save code:", error);

    return NextResponse.json({success: false, error: "Error on share code"}, {status: 500});
  }
}
