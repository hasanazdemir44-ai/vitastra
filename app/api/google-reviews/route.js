import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "GOOGLE_PLACES_API_KEY tanımlı değil." }, { status: 500 });
  }

  try {
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.reviews",
      },
      body: JSON.stringify({
        textQuery: "Vitastra International Consultancy Inc, Mississauga, Ontario, Canada",
        languageCode: "en",
        maxResultCount: 5,
      }),
      next: { revalidate: 3600 },
    });

    const payload = await response.json();
    if (!response.ok) {
      console.error("Google Places API error:", payload);
      return NextResponse.json({ error: "Google Places API isteği başarısız." }, { status: response.status });
    }

    const places = Array.isArray(payload.places) ? payload.places : [];
    const place = places.find((item) =>
      (item.displayName?.text || "").toLowerCase().includes("vitastra")
    );

    if (!place) {
      return NextResponse.json({ error: "Vitastra işletmesi Google Places sonuçlarında bulunamadı." }, { status: 404 });
    }

    const reviews = (place.reviews || []).map((review) => ({
      rating: review.rating || 0,
      text: review.text?.text || review.originalText?.text || "",
      author: review.authorAttribution?.displayName || "Google kullanıcısı",
      relativeTime: review.relativePublishTimeDescription || "",
    })).filter((review) => review.text);

    return NextResponse.json({
      placeId: place.id,
      businessName: place.displayName?.text || "Vitastra",
      rating: place.rating ?? null,
      userRatingCount: place.userRatingCount ?? null,
      reviews,
    }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
  } catch (error) {
    console.error("Google Places route error:", error);
    return NextResponse.json({ error: "Google yorumları alınırken bir hata oluştu." }, { status: 500 });
  }
}
