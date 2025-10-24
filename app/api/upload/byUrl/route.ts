import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export const POST = async (req: Request) => {
  const { url } = await req.json();

  // Fetch the image from the given URL
  const res = await fetch(url);
  const buffer = Buffer.from(await res.arrayBuffer());

  // Store it locally (or upload to S3, etc.)
  const fileName = path.basename(url).split("?")[0];
  const filePath = path.join(process.cwd(), "public", "uploads", fileName);

  await writeFile(filePath, buffer);

  return NextResponse.json({
    success: 1,
    file: { url: `/uploads/${fileName}` },
  });
};
