import { NextResponse } from "next/server";
import { lookupFixture, type AnalyzeResult } from "@/lib/analyzeFixtures";

export type { AnalyzeResult };

/**
 * Mock endpoint for the (under-construction) AI image-analysis service.
 *
 * It accepts the uploaded photo as multipart/form-data under the "image" field
 * and returns a category / subcategory / title / description guess.
 *
 * Until the real model is wired up, we fake recognition by matching on the
 * uploaded photo's filename: known images (see src/lib/analyzeFixtures.ts)
 * return their own values, everything else gets a sensible fallback. The
 * response shape (AnalyzeResult) is the contract the frontend relies on, so
 * keep it stable when wiring up the real service.
 */
export async function POST(request: Request) {
  // Pull the uploaded file out so we can read its name (ignored otherwise).
  let filename: string | null = null;
  try {
    const form = await request.formData();
    const image = form.get("image");
    if (image instanceof File) filename = image.name;
  } catch {
    // No / invalid form body — fall through to the fallback result.
  }

  // Simulate model latency. Kept deliberately slow so the scanning animation
  // is clearly visible; tune down once the real service is wired up.
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return NextResponse.json(lookupFixture(filename));
}
