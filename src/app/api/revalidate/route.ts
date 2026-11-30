import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { revalidateSecret } from "@/sanity/env";

interface WebhookPayload {
  _type?: string;
  slug?: { current?: string };
}

export async function POST(req: NextRequest) {
  try {
    if (!revalidateSecret) {
      return NextResponse.json(
        { error: "Revalidate secret not configured." },
        { status: 500 }
      );
    }

    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      revalidateSecret
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Invalid webhook signature." },
        { status: 401 }
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: "Bad request: missing document _type." },
        { status: 400 }
      );
    }

    const revalidated: string[] = [];

    if (body._type === "insight") {
      revalidateTag("insights", "max");
      revalidated.push("insights");
      if (body.slug?.current) {
        const tag = `insight-${body.slug.current}`;
        revalidateTag(tag, "max");
        revalidated.push(tag);
      }
    } else if (body._type === "topic") {
      revalidateTag("topics", "max");
      revalidateTag("insights", "max");
      revalidated.push("topics", "insights");
      if (body.slug?.current) {
        const tag = `topic-${body.slug.current}`;
        revalidateTag(tag, "max");
        revalidated.push(tag);
      }
    } else if (body._type === "siteSettings") {
      revalidateTag("siteSettings", "max");
      revalidated.push("siteSettings");
    } else if (body._type === "editorialPrint") {
      revalidateTag("editorialPrints", "max");
      revalidateTag("siteSettings", "max");
      revalidateTag("topics", "max");
      revalidateTag("insights", "max");
      revalidated.push("editorialPrints", "siteSettings", "topics", "insights");
    }

    revalidatePath("/", "layout");

    return NextResponse.json({
      revalidated,
      now: Date.now(),
    });
  } catch (err) {
    console.error("Webhook revalidation error:", err);
    return NextResponse.json(
      { error: "Failed to process webhook." },
      { status: 500 }
    );
  }
}
