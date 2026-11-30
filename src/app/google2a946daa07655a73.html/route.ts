export function GET() {
  return new Response(
    "google-site-verification: google2a946daa07655a73.html",
    {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
