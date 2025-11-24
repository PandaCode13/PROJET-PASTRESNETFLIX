// app/api/test/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const testMovies = [
    { id: 550, title: "Fight Club" },
    { id: 278, title: "The Shawshank Redemption" },
    { id: 680, title: "Pulp Fiction" },
    { id: 1062722, title: "Le film problématique" }
  ];

  const results = [];

  for (const movie of testMovies) {
    try {
      const response = await fetch(`http://localhost:3000/api/movies/${movie.id}`);
      const data = await response.json();
      
      results.push({
        id: movie.id,
        expected: movie.title,
        status: response.status,
        actual: data.title || data.error,
        success: response.ok
      });
    } catch (error) {
      results.push({
        id: movie.id,
        expected: movie.title,
        status: 'ERROR',
        actual: error instanceof Error ? error.message : 'Unknown error',
        success: false
      });
    }
  }

  return NextResponse.json({ results });
}