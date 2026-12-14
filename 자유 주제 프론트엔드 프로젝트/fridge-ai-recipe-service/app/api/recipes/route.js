import { NextResponse } from "next/server";
import { recipes } from "@/data/recipes";

export async function GET() {
  try {
    return NextResponse.json({ recipes });
  } catch {
    return NextResponse.json({ message: "레시피 데이터를 불러오지 못했습니다." }, { status: 500 });
  }
}
