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

    const dbTransactions = await prisma.transaction.findMany({
      where: { userId: session.user.id },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });

    const formatted = dbTransactions.map((tx) => ({
      id: tx.id,
      title: tx.description,
      amount: tx.amount,
      type: tx.type === "INCOME" ? "pemasukan" : "pengeluaran",
      category: tx.category,
      date: tx.date.toISOString().split("T")[0],
      paymentMethod: tx.paymentMethod,
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/transactions error:", error);
    return NextResponse.json({ error: "Gagal memuat transaksi" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, amount, type, category, date, paymentMethod } = body;

    if (!title || amount === undefined || !type || !category) {
      return NextResponse.json({ error: "Data transaksi tidak lengkap" }, { status: 400 });
    }

    const newTx = await prisma.transaction.create({
      data: {
        description: title,
        amount: Math.round(Number(amount)),
        type: type === "pemasukan" ? "INCOME" : "EXPENSE",
        category,
        paymentMethod: paymentMethod || "Manual Input",
        date: date ? new Date(date) : new Date(),
        userId: session.user.id,
      },
    });

    return NextResponse.json(
      {
        id: newTx.id,
        title: newTx.description,
        amount: newTx.amount,
        type: newTx.type === "INCOME" ? "pemasukan" : "pengeluaran",
        category: newTx.category,
        date: newTx.date.toISOString().split("T")[0],
        paymentMethod: newTx.paymentMethod,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/transactions error:", error);
    return NextResponse.json({ error: "Gagal menyimpan transaksi" }, { status: 500 });
  }
}