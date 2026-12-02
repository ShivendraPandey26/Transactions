import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Transactions, { TRANSACTION_STATUSES } from "@/models/Transactions";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();
    const { customerName, amount } = body;

    if (
      typeof customerName !== "string" ||
      !customerName.trim() ||
      amount === undefined ||
      amount === null
    ) {
      return NextResponse.json(
        { error: "Valid customerName and amount are required." },
        { status: 400 },
      );
    }

    const status: (typeof TRANSACTION_STATUSES)[number] =
      typeof amount === "number" && amount > 0 ? "COMPLETED" : "FAILED";

    const reference = `TXN-${Date.now()}-${crypto.randomUUID()}`;

    const newTransaction = await Transactions.create({
      reference,
      customerName: customerName.trim(),
      amount,
      status,
    });

    return NextResponse.json(
      {
        message: "Transaction created successfully",
        data: newTransaction,
      },
      { status: 201 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();

    const transactions = await Transactions.find().sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        message: "Transactions fetched successfully",
        data: transactions,
      },
      { status: 200 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
