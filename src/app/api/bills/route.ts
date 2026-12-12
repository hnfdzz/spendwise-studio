import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbBills = await prisma.bill.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "asc" },
    });

    const formatted = dbBills.map((bill) => ({
      id: bill.id,
      name: bill.name,
      category: bill.category,
      amount: bill.amount,
      dueDate: bill.dueDate,
      status: bill.status === "PAID" ? "Lunas" : "Belum Bayar",
      icon: bill.icon,
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/bills error:", error);
    return NextResponse.json({ error: "Gagal memuat tagihan" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, category, amount, dueDate, icon } = body;

    if (!name || !category || amount === undefined || !dueDate) {
      return NextResponse.json({ error: "Data tagihan tidak lengkap" }, { status: 400 });
    }

    const newBill = await prisma.bill.create({
      data: {
        name,
        category,
        amount: Math.round(Number(amount)),
        dueDate,
        icon: icon || "utility",
        status: "UNPAID",
        userId: session.user.id,
      },
    });

    return NextResponse.json(
      {
        id: newBill.id,
        name: newBill.name,
        category: newBill.category,
        amount: newBill.amount,
        dueDate: newBill.dueDate,
        status: "Belum Bayar",
        icon: newBill.icon,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/bills error:", error);
    return NextResponse.json({ error: "Gagal menambah tagihan" }, { status: 500 });
  }
}