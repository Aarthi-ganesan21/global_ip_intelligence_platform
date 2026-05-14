import { Request, Response } from 'express';
import { db, isDbConfigured } from '../../src/db';
import { ipAssets, notifications } from '../../src/db/schema';
import { count, eq } from 'drizzle-orm';

export const DashboardController = {
  async getStats(req: Request, res: Response) {
    try {
      if (!isDbConfigured) {
        throw new Error('Database not configured');
      }

      const assetCount = await db.select({ value: count() }).from(ipAssets);
      const notificationCount = await db.select({ value: count() }).from(notifications).where(eq(notifications.isRead, false));
      
      res.json({
        totalAssets: assetCount[0].value,
        unreadNotifications: notificationCount[0].value,
        portfolioValue: 1200000, 
        growth: 7.8
      });
    } catch (error) {
      if (isDbConfigured) {
        console.error('Dashboard Stats Error:', error);
      }
      // Fallback to mock data for demonstration if DB is not available
      res.json({
        totalAssets: 12,
        unreadNotifications: 3,
        portfolioValue: 1200000,
        growth: 7.8,
        isDemo: true
      });
    }
  }
};
