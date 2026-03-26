import { db } from "@/lib/db";

export async function createAlert(
  userId: string,
  productId: string,
  targetPrice: number
) {
  // One alert per user per product
  const existing = await db.priceAlert.findFirst({
    where: { userId, productId },
  });

  if (existing) {
    // Update target price instead
    return db.priceAlert.update({
      where: { id: existing.id },
      data:  { targetPrice, triggered: false },
    });
  }

  return db.priceAlert.create({
    data: { userId, productId, targetPrice },
  });
}

export async function getUserAlerts(userId: string) {
  return db.priceAlert.findMany({
    where:   { userId },
    include: { product: { select: { id: true, name: true, imageUrl: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteAlert(alertId: string, userId: string) {
  const alert = await db.priceAlert.findUnique({ where: { id: alertId } });
  if (!alert)               throw new Error("Alert not found.");
  if (alert.userId !== userId) throw new Error("Not authorized.");

  return db.priceAlert.delete({ where: { id: alertId } });
}

// Called by the cron job in scripts/priceAlertChecker.ts
export async function checkAndTriggerAlerts() {
  const alerts = await db.priceAlert.findMany({
    where:   { triggered: false },
    include: {
      product: {
        include: {
          stores: { orderBy: { price: "asc" }, take: 1 },
        },
      },
      user: { select: { id: true, email: true } },
    },
  });

  const triggered = [];

  for (const alert of alerts) {
    const lowestPrice = alert.product.stores[0]?.price;
    if (lowestPrice === undefined) continue;

    if (lowestPrice <= alert.targetPrice) {
      await db.priceAlert.update({
        where: { id: alert.id },
        data:  { triggered: true },
      });

      triggered.push({
        userId:      alert.userId,
        email:       alert.user.email,
        productName: alert.product.name,
        lowestPrice,
        targetPrice: alert.targetPrice,
      });
    }
  }

  return triggered; // use this to send emails
}