import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export const POST = async (req: Request) => {
  const formData = await req.formData();
  const file = formData.get("image") as File;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filePath = path.join(process.cwd(), "public", "uploads", file.name);

  await writeFile(filePath, buffer);

  return NextResponse.json({
    success: 1,
    file: { url: `/uploads/${file.name}` },
  });
};
