import { NextResponse } from "next/server";

export async function GET() {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "TMDB_API_KEY is missing" },
        { status: 500 }
      );
    }

    const url = `https://api.themoviedb.org/3/movie/popular?language=fr-FR&api_key=${apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    return NextResponse.json(data.results.slice(0, 5));
  } catch (error) {
    return NextResponse.json(
      { error: "Server error while fetching TMDB" },
      { status: 500 }
    );
  }
}
