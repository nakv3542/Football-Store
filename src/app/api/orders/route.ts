import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, items, total, shipping, address, city, country, phone } = body;

  const order = await prisma.order.create({
    data: {
      userId,
      total,
      shipping,
      address,
      city,
      country,
      phone,
      status: "pending",
      items: {
        create: items.map((item: {
          productId: string;
          name: string;
          size: string;
          quantity: number;
          price: number;
        }) => ({
          productId: item.productId,
          name: item.name,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: { items: true },
  });

  return NextResponse.json(order, { status: 201 });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  const orders = await prisma.order.findMany({
    where: userId ? { userId } : undefined,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}
