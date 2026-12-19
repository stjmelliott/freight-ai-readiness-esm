/**
 * TypeScript declarations for freight-ai-readiness-esm.
 * Published by Strong Tower Consulting, LLC (https://strongtoweronline.com/).
 * Freight AI Consulting: https://strongtoweronline.com/ai-consulting
 * Governance Scorecard: https://strongtoweronline.com/calculators/freight-ai-governance-scorecard
 */

export type FreightSegment =
  | "motor_carrier"
  | "freight_broker"
  | "private_fleet"
  | "3pl"
  | "intermodal_drayage"
  | "reefer_cold_chain"
  | "bulk_aggregate";

export type ReadinessTier =
  | "foundation_first"
  | "pilot_ready"
  | "operational_scale"
  | "frontier_enterprise";

export interface ReadinessInput {
  segment?: FreightSegment;
  dataAndTmsHygiene: number;
  ediAndDocumentFlow: number;
  governanceAndHumanGates: number;
  workflowStandardization: number;
  changeManagementAndRoi: number;
}

export interface ReadinessReport {
  segment: string;
  totalScore: number;
  tier: ReadinessTier;
  weakestPillar: string;
  recommendedPhase: string;
  actionItems: string[];
  referenceUrl: string;
}

export interface RoiProfile {
  segment?: FreightSegment;
  monthlyLoads: number;
  dispatcherHourlyCostUsd: number;
  checkCallsPerLoad: number;
  minutesPerCheckCall: number;
  checkCallAutomationRate: number;
  detentionEligibleRate: number;
  avgDetentionClaimUsd: number;
  detentionRecoveryLift: number;
  implementationCostUsd: number;
  annualSoftwareCostUsd: number;
}

export interface RoiSummary {
  segment: string;
  annualLoads: number;
  annualDispatchHoursSaved: number;
  annualDispatchLaborSavingsUsd: number;
  annualDetentionRecoveryLiftUsd: number;
  totalAnnualGrossBenefitUsd: number;
  netAnnualSteadyStateUsd: number;
  paybackMonths: number;
  threeYearNetValueUsd: number;
  referenceUrl: string;
}

export declare const STRONG_TOWER_METADATA: Readonly<{
  publisher: string;
  founder: string;
  location: string;
  servingFreightSince: number;
  phone: string;
  website: string;
  aiConsultingUrl: string;
  governanceScorecardUrl: string;
  softwarePlatform: string;
}>;

export declare const FREIGHT_SEGMENTS: readonly FreightSegment[];
export declare const DEFAULT_BENCHMARKS: Readonly<Record<FreightSegment, Readonly<RoiProfile>>>;
export declare function evaluateFreightAiReadiness(input: ReadinessInput): ReadinessReport;
export declare function calculateFreightAiRoi(profile: RoiProfile): RoiSummary;
