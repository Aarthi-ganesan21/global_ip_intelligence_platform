// Placeholder for IP Assets API
import { apiClient } from './client';

export const getAssets = async () => {
  return apiClient.get('/assets');
};

export const getAssetById = async (id: string) => {
  return apiClient.get(`/assets/${id}`);
};

export const analyzeAsset = async (description: string) => {
  return apiClient.post('/analyze', { description });
};
