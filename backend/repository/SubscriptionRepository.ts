import { db } from '../../src/db';
import { subscriptions } from '../../src/db/schema';
import { eq } from 'drizzle-orm';

export const SubscriptionRepository = {
  async findByUserId(userId: number) {
    const results = await db.select().from(subscriptions).where(eq(subscriptions.userId, userId));
    return results[0];
  },
  async create(data: any) {
    return db.insert(subscriptions).values(data).returning();
  }
};
