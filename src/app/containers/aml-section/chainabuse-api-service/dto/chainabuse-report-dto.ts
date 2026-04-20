export type ChainabuseReportDto = {
  id?: string;
  category?: string;
  description?: string;
  createdAt?: string;
  confidenceScore?: number;
  reportedLoss?: unknown;
};