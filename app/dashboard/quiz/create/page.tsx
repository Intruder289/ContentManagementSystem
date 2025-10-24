import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const documentId = formData.get("documentId") as string;

    if (!title || !documentId) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

  } catch (error) {
    console.error("Failed to create quiz:", error);
    return NextResponse.json({ error: "Failed to create quiz." }, { status: 500 });
  }
};
