import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/authorization/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
      registerNumber: user.registerNumber,
      branchName: user.branchName,
      className: user.className,
      boardName: user.boardName,
      adminName: user.adminName,
    },
  });
}
