import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const existingBill = await prisma.bill.findFirst({
      where: { id: params.id, userId: session.user.id },
    });

    if (!existingBill) {
      return NextResponse.json({ error: "Tagihan tidak ditemukan" }, { status: 404 });
    }

    const body = await req.json();
    const paymentMethod = body.paymentMethod || "Pembayaran Digital";

    const [updatedBill, createdTx] = await prisma.$transaction([
      prisma.bill.update({
        where: { id: params.id },
        data: { status: "PAID" },
      }),
      prisma.transaction.create({
        data: {
          description: `Tagihan: ${existingBill.name}`,
          amount: existingBill.amount,
          type: "EXPENSE",
          category: existingBill.category,
          paymentMethod,
          date: new Date(),
          userId: session.user.id,
        },
      }),
    ]);

    return NextResponse.json({
      bill: {
        id: updatedBill.id,
        name: updatedBill.name,
        category: updatedBill.category,
        amount: updatedBill.amount,
        dueDate: updatedBill.dueDate,
        status: "Lunas",
        icon: updatedBill.icon,
      },
      transaction: {
        id: createdTx.id,
        title: createdTx.description,
        amount: createdTx.amount,
        type: "pengeluaran",
        category: createdTx.category,
        date: createdTx.date.toISOString().split("T")[0],
        paymentMethod: createdTx.paymentMethod,
      },
    });
  } catch (error) {
    console.error("PATCH /api/bills/[id] error:", error);
    return NextResponse.json({ error: "Gagal memproses pembayaran tagihan" }, { status: 500 });
  }
}