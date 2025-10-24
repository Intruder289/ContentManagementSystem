import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { prisma } from "@/lib/prisma";

export const POST = async (req: Request) => {
  try {
    const formData = await req.formData();
    const videoFile = formData.get("video") as File;
    const title = formData.get("title") as string;
    // const documentId = formData.get("documentId") as string;

    if (!videoFile || !title) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const buffer = Buffer.from(await videoFile.arrayBuffer());
    const ext = videoFile.name.split(".").pop();
    const filename = `${uuidv4()}.${ext}`;
    const uploadPath = path.join(process.cwd(), "public", "uploads", "videos", filename);

    // Save video file
    await writeFile(uploadPath, buffer);

    // Save metadata to DB
    await prisma.video.create({ data: { title, filename } });
    console.log({ title, filename, path: `/uploads/videos/${filename}` });

    return NextResponse.json({ success: true, filename });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to upload video." }, { status: 500 });
  }
};



export const GET = async (req: Request) => {
  try {
    const videos = await prisma.video.findMany();
    return NextResponse.json(videos);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch videos." }, { status: 500 });
  }
};