
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = "ChIJnY5Ghq94xm4REqhcKRkntKA";

  if (!apiKey) {
    return NextResponse.json(
      { error: "Google API anahtarı bulunamadı." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "id,displayName,rating,userRatingCount,reviews",
        },
        next: { revalidate: 3600 },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Google Places API hatası.", details: data },
        { status: response.status }
      );
    }

    return NextResponse.json({
      businessName: data.displayName?.text || "Vitastra",
      placeId: data.id,
      rating: data.rating || 0,
      userRatingCount: data.userRatingCount || 0,
      reviews: (data.reviews || []).map((review) => ({
        author: review.authorAttribution?.displayName || "Google kullanıcısı",
        text: review.originalText?.text || review.text?.text || "",
        rating: review.rating || 0,
        relativeTime: review.relativePublishTimeDescription || "",
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Google yorumları alınamadı.", details: error.message },
      { status: 500 }
    );
  }
}
