import { NextRequest, NextResponse } from "next/server";

// Reverse geocoding for the iOS "use my current location" affordance.
// Runs server-side so the request is made with a key that can be locked to
// this server's IP rather than the browser-exposed Places key.

interface GoogleComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json({ error: "lat and lng required" }, { status: 400 });
  }

  const latNum = Number(lat);
  const lngNum = Number(lng);
  if (
    !Number.isFinite(latNum) ||
    !Number.isFinite(lngNum) ||
    Math.abs(latNum) > 90 ||
    Math.abs(lngNum) > 180
  ) {
    return NextResponse.json({ error: "invalid coordinates" }, { status: 400 });
  }

  const key =
    process.env.GOOGLE_MAPS_SERVER_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Google Maps key not configured" },
      { status: 500 }
    );
  }

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/geocode/json");
    url.searchParams.set("latlng", `${latNum},${lngNum}`);
    url.searchParams.set("result_type", "street_address");
    url.searchParams.set("key", key);

    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json(
        { error: `Geocoding API ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const result = data?.results?.[0];
    if (!result) {
      return NextResponse.json({ street: "", city: "", state: "", zip: "" });
    }

    let streetNumber = "";
    let route = "";
    let city = "";
    let state = "";
    let zip = "";

    for (const c of (result.address_components || []) as GoogleComponent[]) {
      const type = c.types[0];
      if (type === "street_number") streetNumber = c.long_name;
      else if (type === "route") route = c.long_name;
      else if (type === "locality") city = c.long_name;
      else if (type === "administrative_area_level_1") state = c.short_name;
      else if (type === "postal_code") zip = c.long_name;
    }

    return NextResponse.json({
      street: streetNumber ? `${streetNumber} ${route}` : route,
      city,
      state,
      zip,
    });
  } catch (err) {
    console.error("Reverse geocode error:", err);
    return NextResponse.json({ error: "Geocoding failed" }, { status: 502 });
  }
}
