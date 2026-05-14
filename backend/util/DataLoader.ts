import { db, isDbConfigured } from '../../src/db';
import { users, ipAssets, notifications } from '../../src/db/schema';
import { count } from 'drizzle-orm';

export const DataLoader = {
  async loadInitialData() {
    if (!isDbConfigured) {
      console.log('Database not configured. Skipping seeding.');
      return;
    }
    
    console.log('Seeding initial system data...');
    
    try {
      // Check if data already exists
      const userCount = await db.select({ value: count() }).from(users);
      if (userCount[0].value > 0) {
        console.log('Data already seeded. Skipping.');
        return;
      }

      // Seed User
      const [user] = await db.insert(users).values({
        email: 'john.doe@globaltech.com',
        firstName: 'John',
        lastName: 'Doe',
        password: 'hashed_password', // placeholder
      }).returning();

      // Seed Assets
      await db.insert(ipAssets).values([
        { 
          id: 'PAT-2024-001', 
          title: 'Quantum Computing Encryption Layer', 
          type: 'Patent', 
          status: 'Granted', 
          jurisdiction: 'US', 
          filingDate: '2024-01-15',
          ownerId: user.id
        },
        { 
          id: 'TM-2024-002', 
          title: 'AI Insight Brand', 
          type: 'Trademark', 
          status: 'Pending', 
          jurisdiction: 'EU', 
          filingDate: '2024-02-20',
          ownerId: user.id
        },
        { 
          id: 'CR-2024-003', 
          title: 'Neural Network Documentation', 
          type: 'Copyright', 
          status: 'Granted', 
          jurisdiction: 'Global', 
          filingDate: '2024-03-05',
          ownerId: user.id
        }
      ]);

      // Seed Notifications
      await db.insert(notifications).values([
        { userId: user.id, message: 'Patent #PAT-2024-001 has been officially granted.', type: 'info' },
        { userId: user.id, message: 'Priority deadline approaching for JP filing.', type: 'warning' },
        { userId: user.id, message: 'Potential infringement detected in competitor filing USPTO-2293.', type: 'critical' }
      ]);

      console.log('Seed successful.');
    } catch (error) {
      console.error('Seed Error:', error);
    }
  }
};
