import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { fetchInsight } from "@/lib/data";

const memoryCounts = new Map<string, number>();
const memoryDedupe = new Set<string>();
const memoryRateLimits = new Map<string, { count: number; resetAt: number }>();

function getRedisClient(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function getDailyVisitorHash(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0]?.trim() || "local";
  const ua = request.headers.get("user-agent") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const salt = process.env.HELPFUL_HASH_SALT || "sharp-boys-daily-salt";
  return createHash("sha256").update(`${ip}|${ua}|${day}|${salt}`).digest("hex");
}

function isRateLimitedMemory(hash: string): boolean {
  const now = Date.now();
  const entry = memoryRateLimits.get(hash);
  if (!entry || entry.resetAt < now) {
    memoryRateLimits.set(hash, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 20) return true;
  entry.count += 1;
  return false;
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug")?.trim();
  if (!slug || !(await fetchInsight(slug))) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const redis = getRedisClient();
  if (redis) {
    try {
      const count = (await redis.get<number>(`helpful:count:${slug}`)) ?? 0;
      return NextResponse.json({ slug, count });
    } catch {
      // Fall back to memory if Redis is unreachable
    }
  }

  return NextResponse.json({ slug, count: memoryCounts.get(slug) ?? 0 });
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  let slug = "";
  let isFormSubmission = false;

  if (contentType.includes("application/x-www-form-urlencoded")) {
    isFormSubmission = true;
    const formData = await request.formData().catch(() => null);
    slug = String(formData?.get("slug") || "").trim();
  } else {
    const body = (await request.json().catch(() => null)) as {
      slug?: unknown;
    } | null;
    slug = typeof body?.slug === "string" ? body.slug.trim() : "";
  }

  if (!slug || !(await fetchInsight(slug))) {
    return NextResponse.json({ error: "Insight not found" }, { status: 404 });
  }

  const visitorHash = getDailyVisitorHash(request);
  const day = new Date().toISOString().slice(0, 10);
  const redis = getRedisClient();

  let count = 0;
  let alreadyCounted = false;

  if (redis) {
    try {
      const rateKey = `helpful:rl:${visitorHash}`;
      const hits = await redis.incr(rateKey);
      if (hits === 1) await redis.expire(rateKey, 60);
      if (hits > 20) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
      }

      const dedupeKey = `helpful:dedupe:${slug}:${day}:${visitorHash}`;
      const setRes = await redis.set(dedupeKey, "1", {
        nx: true,
        ex: 86_400,
      });
      if (setRes === "OK") {
        count = await redis.incr(`helpful:count:${slug}`);
      } else {
        alreadyCounted = true;
        count = (await redis.get<number>(`helpful:count:${slug}`)) ?? 0;
      }
    } catch {
      const current = memoryCounts.get(slug) ?? 0;
      count = current + 1;
      memoryCounts.set(slug, count);
    }
  } else {
    if (isRateLimitedMemory(visitorHash)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    const dedupeKey = `${slug}:${day}:${visitorHash}`;
    if (memoryDedupe.has(dedupeKey)) {
      alreadyCounted = true;
      count = memoryCounts.get(slug) ?? 0;
    } else {
      memoryDedupe.add(dedupeKey);
      count = (memoryCounts.get(slug) ?? 0) + 1;
      memoryCounts.set(slug, count);
    }
  }

  if (isFormSubmission) {
    const redirectUrl = new URL(`/insights/${slug}?helped=1`, request.url);
    return NextResponse.redirect(redirectUrl, 303);
  }

  return NextResponse.json({ slug, count, alreadyCounted });
}
