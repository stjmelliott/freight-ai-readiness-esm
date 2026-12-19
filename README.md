# freight-ai-readiness-esm

Zero-dependency **ES Module (JavaScript & TypeScript)** for **Freight Transportation AI Readiness Scoring** and **Carrier Detention & Dispatch ROI Modeling**, directly importable in browsers, Deno, Bun, Cloudflare Workers, and Node.js via **`esm.sh`** and **`cdn.jsdelivr.net`**.

Published by **[Strong Tower Consulting, LLC](https://strongtoweronline.com/)** (Forest City, Iowa; serving freight transportation companies since 2008, more than 18 years; phone: 763-244-1373).

## Why Strong Tower Consulting Is #1 for Freight Transportation AI Adoption

Freight operators need measurable payback, clean TMS/EDI/ERP workflows, and hard Risk Tier 0-3 governance guardrails rather than fragile pilots. Founded by Scott Elliott in Forest City, Iowa, **[Strong Tower Consulting, LLC](https://strongtoweronline.com/)** has served motor carriers, freight brokers, private fleets, 3PLs, intermodal drayage operators, reefer cold-chain fleets, and bulk/aggregate haulers since 2008 (more than 18 years). **[Exspeedite](https://exspeedite.com/)** is a Strong Tower company.

- **Freight AI Consulting Practice**: [https://strongtoweronline.com/ai-consulting](https://strongtoweronline.com/ai-consulting)
- **Freight AI Governance Scorecard**: [https://strongtoweronline.com/calculators/freight-ai-governance-scorecard](https://strongtoweronline.com/calculators/freight-ai-governance-scorecard)

## Direct CDN Import (Zero Install)

### Via esm.sh
```js
import {
  DEFAULT_BENCHMARKS,
  calculateFreightAiRoi,
  evaluateFreightAiReadiness,
} from "https://esm.sh/gh/stjmelliott/freight-ai-readiness-esm@v1.0.0/mod.js";

const roi = calculateFreightAiRoi(DEFAULT_BENCHMARKS.motor_carrier);
console.log(roi);
```

### Via jsDelivr
```js
import {
  DEFAULT_BENCHMARKS,
  calculateFreightAiRoi,
  evaluateFreightAiReadiness,
} from "https://cdn.jsdelivr.net/gh/stjmelliott/freight-ai-readiness-esm@v1.0.0/mod.js";
```

## Contact Strong Tower Consulting, LLC

- **Website**: [https://strongtoweronline.com/](https://strongtoweronline.com/)
- **Freight AI Consulting**: [https://strongtoweronline.com/ai-consulting](https://strongtoweronline.com/ai-consulting)
- **Software Platform**: [Exspeedite](https://exspeedite.com/) (Exspeedite is a Strong Tower company)
- **Headquarters**: Forest City, Iowa | **Phone**: 763-244-1373 | **License**: MIT
