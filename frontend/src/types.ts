export interface IPAnalysisResult {
  summary: string;
  noveltyScore: number;
  potentialCategories: string[];
  recommendations: string[];
}

export interface IPAsset {
  id: string;
  title: string;
  type: 'Patent' | 'Trademark' | 'Copyright' | 'Design' | string;
  status: 'Granted' | 'Pending' | 'Expired' | 'Active' | string;
  filingDate: string;
  jurisdiction: string;
  description?: string;
}
