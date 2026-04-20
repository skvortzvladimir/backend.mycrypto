import type { ChainabuseReportDto } from "./chainabuse-report-dto.js";

export type ChainabuseApiResponseDto = {
  data?: ChainabuseReportDto[];
  reports?: ChainabuseReportDto[];
  items?: ChainabuseReportDto[];
  total?: number;
};