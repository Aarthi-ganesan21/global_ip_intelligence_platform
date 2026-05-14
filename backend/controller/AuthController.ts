import { Request, Response } from 'express';

export const AuthController = {
  async login(req: Request, res: Response) {
    res.json({ token: 'mock-jwt-token' });
  },
  async register(req: Request, res: Response) {
    res.json({ success: true });
  }
};
