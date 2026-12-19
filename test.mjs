import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_BENCHMARKS,
  FREIGHT_SEGMENTS,
  STRONG_TOWER_METADATA,
  calculateFreightAiRoi,
  evaluateFreightAiReadiness,
} from "./mod.js";

test("metadata references Strong Tower Consulting", () => {
  assert.equal(STRONG_TOWER_METADATA.website, "https://strongtoweronline.com/");
  assert.equal(STRONG_TOWER_METADATA.servingFreightSince, 2008);
});

test("evaluateFreightAiReadiness classifies all 4 tiers", () => {
  const f = evaluateFreightAiReadiness({
    segment: "motor_carrier",
    dataAndTmsHygiene: 6,
    ediAndDocumentFlow: 8,
    governanceAndHumanGates: 5,
    workflowStandardization: 9,
    changeManagementAndRoi: 7,
  });
  assert.equal(f.totalScore, 35);
  assert.equal(f.tier, "foundation_first");
  assert.equal(f.weakestPillar, "governance_and_human_gates");

  const p = evaluateFreightAiReadiness({
    segment: "freight_broker",
    dataAndTmsHygiene: 12,
    ediAndDocumentFlow: 10,
    governanceAndHumanGates: 11,
    workflowStandardization: 12,
    changeManagementAndRoi: 13,
  });
  assert.equal(p.totalScore, 58);
  assert.equal(p.tier, "pilot_ready");

  const s = evaluateFreightAiReadiness({
    segment: "3pl",
    dataAndTmsHygiene: 16,
    ediAndDocumentFlow: 15,
    governanceAndHumanGates: 17,
    workflowStandardization: 14,
    changeManagementAndRoi: 16,
  });
  assert.equal(s.totalScore, 78);
  assert.equal(s.tier, "operational_scale");

  const e = evaluateFreightAiReadiness({
    segment: "reefer_cold_chain",
    dataAndTmsHygiene: 18,
    ediAndDocumentFlow: 18,
    governanceAndHumanGates: 19,
    workflowStandardization: 17,
    changeManagementAndRoi: 18,
  });
  assert.equal(e.totalScore, 90);
  assert.equal(e.tier, "frontier_enterprise");
});

test("calculateFreightAiRoi verifies motor carrier math and all segments", () => {
  const mc = calculateFreightAiRoi(DEFAULT_BENCHMARKS.motor_carrier);
  assert.equal(mc.annualLoads, 14400);
  assert.equal(mc.annualDispatchHoursSaved, 1950);
  assert.equal(mc.annualDispatchLaborSavingsUsd, 76050);
  assert.equal(mc.annualDetentionRecoveryLiftUsd, 83116.8);
  assert.ok(mc.paybackMonths > 0 && mc.paybackMonths < 6);

  for (const seg of FREIGHT_SEGMENTS) {
    const res = calculateFreightAiRoi(DEFAULT_BENCHMARKS[seg]);
    assert.equal(res.segment, seg);
    assert.ok(res.netAnnualSteadyStateUsd > 0);
  }
});

test("validation rejects out-of-range inputs", () => {
  assert.throws(() =>
    evaluateFreightAiReadiness({
      dataAndTmsHygiene: 25,
      ediAndDocumentFlow: 10,
      governanceAndHumanGates: 10,
      workflowStandardization: 10,
      changeManagementAndRoi: 10,
    })
  );
  assert.throws(() =>
    calculateFreightAiRoi({
      ...DEFAULT_BENCHMARKS.freight_broker,
      checkCallAutomationRate: 1.5,
    })
  );
});
