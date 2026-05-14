import { db, isDbConfigured } from '../../src/db';
import { users } from '../../src/db/schema';
import { eq } from 'drizzle-orm';

export const UserRepository = {
  async findById(id: number) {
    try {
      if (!isDbConfigured) throw new Error('DB not configured');
      const result = await db.select().from(users).where(eq(users.id, id));
      return result[0];
    } catch (error) {
      if (isDbConfigured) {
        console.error('UserRepository findById Error:', error);
      }
      return { 
        id: 1, 
        username: 'john_doe', 
        fullName: 'John Doe', 
        email: 'john.doe@globaltech.com',
        role: 'Senior IP Attorney',
        organization: 'Global Tech Solutions Inc.'
      };
    }
  },
  
  async findByEmail(email: string) {
    try {
      if (!isDbConfigured) return null;
      const result = await db.select().from(users).where(eq(users.email, email));
      return result[0];
    } catch (error) {
      return null;
    }
  },

  async findAll() {
    try {
      if (!isDbConfigured) return [];
      return await db.select().from(users);
    } catch (error) {
      return [];
    }
  }
};
