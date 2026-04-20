import type { ChainabuseReportDto } from "./chainabuse-report-dto.js";

export type ChainabuseApiResponseDto =
  | ChainabuseReportDto[]
  | {
      data?: ChainabuseReportDto[];
      reports?: ChainabuseReportDto[];
      items?: ChainabuseReportDto[];
      total?: number;
    };