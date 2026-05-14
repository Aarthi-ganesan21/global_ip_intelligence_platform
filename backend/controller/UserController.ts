import { Request, Response } from 'express';
import { UserService } from '../service/UserService';

export const UserController = {
  async getProfile(req: Request, res: Response) {
    const user = await UserService.getUserProfile(Number(req.params.id));
    res.json(user);
  }
};
