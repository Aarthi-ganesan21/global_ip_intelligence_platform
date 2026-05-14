import { Request, Response } from 'express';
import { AIAnalysisService } from '../service/AIAnalysisService';

export const AIAnalysisController = {
  async analyze(req: Request, res: Response) {
    const result = await AIAnalysisService.analyzeNovelty(req.body.description);
    res.json(result);
  }
};
