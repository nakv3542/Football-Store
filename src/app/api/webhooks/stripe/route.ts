import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import type Stripe from "stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headerList = await headers();
  const signature = headerList.get("stripe-signature") || "";

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (err: any) {
    console.error(`Webhook signature verification failed.`, err.message);
    return NextResponse.json({ error: `Webhook Error` }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as Stripe.Checkout.Session;
      
      if (session.payment_status === "paid") {
        const items = JSON.parse(session.metadata!.items!);
        
        // Create order in database
        await prisma.order.create({
          data: {
            userId: "anonymous", // Will add user auth later
            status: "completed",
            total: (session.amount_total ?? 0) / 100,
            shipping: 0,
            address: session.customer_details?.address?.line1 || (session as any).shipping_details?.address?.line1 || "N/A",
            city: session.customer_details?.address?.city || (session as any).shipping_details?.address?.city || "N/A",
            country: session.customer_details?.address?.country || (session as any).shipping_details?.address?.country || "N/A",
            phone: session.customer_details?.phone || "N/A",
            items: {
              create: items.map((item: any) => ({
                productId: item.id,
                name: item.name,
                size: item.size,
                quantity: item.quantity,
                price: item.price,
              })),
            },
          },
        });
      }
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
