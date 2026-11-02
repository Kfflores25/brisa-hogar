export async function onRequestGet({ request }) {
  const rawCountry = request.cf && request.cf.country;
  const country =
    typeof rawCountry === "string" ? rawCountry.trim().toUpperCase() : "";

  const normalizedCountry =
    country === "HN" || country === "US" ? country : "OTHER";

  return new Response(JSON.stringify({ country: normalizedCountry }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Content-Type-Options": "nosniff",
    },
  });
}