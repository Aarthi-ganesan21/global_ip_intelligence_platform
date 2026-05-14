import { IPAssetRepository } from '../repository/IPAssetRepository';

export const IPAssetService = {
  async getUserAssets(userId: number) {
    return IPAssetRepository.findByOwnerId(userId);
  }
};
