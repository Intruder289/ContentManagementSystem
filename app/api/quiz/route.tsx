import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { prisma } from "@/lib/prisma";

export const POST = async (req: Request) => {
  try {
    const formData = await req.formData();
  } catch (error) {
 
  }
};



export const GET = async (req: Request) => {
  try {
    const quiz = await prisma.quiz.findMany();
    return NextResponse.json(quiz);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch quiz." }, { status: 500 });
  }
};