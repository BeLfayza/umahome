import { NextResponse } from "next/server";

const suggestEndpoint = "https://suggestqueries.google.com/complete/search";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";

  if (!query) {
    return NextResponse.json({ suggestions: [] });
  }

  try {
    const url = new URL(suggestEndpoint);
    url.searchParams.set("client", "firefox");
    url.searchParams.set("q", query);

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json({ suggestions: [] });
    }

    const payload: unknown = await response.json();
    const suggestions =
      Array.isArray(payload) && Array.isArray(payload[1])
        ? payload[1].filter((item): item is string => typeof item === "string").slice(0, 8)
        : [];

    return NextResponse.json(
      { suggestions },
      { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=600" } },
    );
  } catch {
    return NextResponse.json({ suggestions: [] });
  }
}
