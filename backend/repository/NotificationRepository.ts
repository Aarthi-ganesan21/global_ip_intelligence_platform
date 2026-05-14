import { db, isDbConfigured } from '../../src/db';
import { notifications } from '../../src/db/schema';
import { eq, and } from 'drizzle-orm';

export const NotificationRepository = {
  async findByUserId(userId: number) {
    try {
      if (!isDbConfigured) throw new Error('DB not configured');
      return await db.select().from(notifications).where(eq(notifications.userId, userId));
    } catch (error) {
      if (isDbConfigured) {
        console.error('NotificationRepository Error:', error);
      }
      return [
        { id: 1, message: 'Patent #PAT-2024-001 has been officially granted.', type: 'info', isRead: false, createdAt: new Date().toISOString() },
        { id: 2, message: 'Priority deadline approaching for JP filing.', type: 'warning', isRead: false, createdAt: new Date().toISOString() },
        { id: 3, message: 'Potential infringement detected in competitor filing USPTO-2293.', type: 'critical', isRead: false, createdAt: new Date().toISOString() }
      ];
    }
  },
  async markAsRead(id: number) {
    if (!isDbConfigured) return;
    return db.update(notifications).set({ isRead: true }).where(eq(notifications.id, id));
  },
  async create(data: any) {
    if (!isDbConfigured) return;
    return db.insert(notifications).values(data).returning();
  }
};
