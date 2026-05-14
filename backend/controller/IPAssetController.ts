import { Request, Response } from 'express';
import { IPAssetService } from '../service/IPAssetService';
import { isDbConfigured } from '../../src/db';

export const IPAssetController = {
  async getMyAssets(req: Request, res: Response) {
    try {
      const userId = Number(req.params.userId) || 1; // Default to demo user 1
      const assets = await IPAssetService.getUserAssets(userId);
      res.json(assets);
    } catch (error) {
      if (isDbConfigured) {
        console.error('getMyAssets Error:', error);
      }
      res.status(500).json({ error: 'Failed to fetch assets' });
    }
  }
};
