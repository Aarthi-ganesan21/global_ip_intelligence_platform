import { db, isDbConfigured } from '../../src/db';
import { ipAssets } from '../../src/db/schema';
import { eq } from 'drizzle-orm';

export const IPAssetRepository = {
  async findById(id: string) {
    try {
      if (!isDbConfigured) return null;
      const result = await db.select().from(ipAssets).where(eq(ipAssets.id, id));
      return result[0];
    } catch (error) {
      return null;
    }
  },

  async findByOwnerId(ownerId: number) {
    try {
      if (!isDbConfigured) throw new Error('DB not configured');
      return await db.select().from(ipAssets).where(eq(ipAssets.ownerId, ownerId));
    } catch (error) {
      if (isDbConfigured) {
        console.error('IPAssetRepository Error:', error);
      }
      return [
        { id: 'IP-2023-001', title: 'Quantum Encryption Method', type: 'Patent', status: 'Pending', filingDate: '2023-10-24', jurisdiction: 'US' },
        { id: 'IP-2023-002', title: 'NeuroLink Brand', type: 'Trademark', status: 'Granted', filingDate: '2023-09-15', jurisdiction: 'EU' },
        { id: 'IP-2023-003', title: 'Drone Navigation AI', type: 'Patent', status: 'Rejected', filingDate: '2023-08-30', jurisdiction: 'JP' },
      ];
    }
  },

  async findAll() {
    try {
      return await db.select().from(ipAssets);
    } catch (error) {
      return [
        { id: 'IP-2023-001', title: 'Quantum Encryption Method', type: 'Patent', status: 'Pending', filingDate: '2023-10-24', jurisdiction: 'US' },
        { id: 'IP-2023-002', title: 'NeuroLink Brand', type: 'Trademark', status: 'Granted', filingDate: '2023-09-15', jurisdiction: 'EU' },
      ];
    }
  }
};
