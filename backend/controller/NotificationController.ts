import { Request, Response } from 'express';
import { NotificationRepository } from '../repository/NotificationRepository';

export const NotificationController = {
  async getMyNotifications(req: Request, res: Response) {
    try {
      const results = await NotificationRepository.findByUserId(1); // Demo user ID
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch notifications' });
    }
  },
  async markRead(req: Request, res: Response) {
    const { id } = req.params;
    try {
      await NotificationRepository.markAsRead(parseInt(id));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update notification' });
    }
  }
};
