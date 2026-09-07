# RUN_THROUGHS.md • Three Case Run-Throughs: Priya, Ravi & Anita

> **Empirical Validation of the Borrower Copilot Evaluation Engine**  
> *This document details three complete, realistic end-to-end user journeys through the application. Each case captures the exact questions presented by the 3-stage wizard, the four dynamic analytical outputs, and the personalized Pre-Sanction Negotiation Card generated for branch confrontation.*

---

## 📑 Directory of Personas

| Persona | Archetype | Monthly Income | Requested Loan | Credit Standing | Engine Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Priya Sharma** | Prime Salaried Tech Lead | ₹1,50,000 | ₹8,00,000 | `750+` (Prime Corporate) | 🟢 **`CLEAR_TO_BORROW`** |
| **2. Ravi Kumar** | Mid-Level Operations Manager | ₹75,000 | ₹12,00,000 | `700–749` (Good Standing) | 🟡 **`BORROW_LESS`** |
| **3. Anita Desai** | Over-Leveraged Consultant | ₹48,000 | ₹4,00,000 | `sub-700` (High Risk Spread) | 🔴 **`DO_NOT_BORROW`** |

---

## 🟢 Case 1: Priya Sharma (Clear to Borrow)

### 1. Persona Profile & Context
* **Demographics**: 29 years old, Senior Software Engineer in Indiranagar, Bengaluru.
* **Financial Background**: Highly solvent with disciplined budgeting. Net monthly salary is credited without fail on the 30th. Holds an existing car loan EMI of ₹15,000 with 14 months remaining.
* **Borrowing Objective**: Applying for a ₹8,00,000 personal loan facility to fund an eco-friendly interior renovation for her newly purchased apartment.
* **Credit Standing**: Bureau Score: 785 (Prime Corporate, `750+`). Flawless 7-year repayment history on auto loan and corporate credit cards.

---

### 2. The Questions The App Asked Priya

#### Stage 1: Household Cashflow
* **Question 1 (Net Monthly Income)**: *"What is your verified net monthly take-home earnings?"*
  * **Priya's Input**: `₹1,50,000`
  * *App Dynamic Feedback*: Dynamic badge updates to `Bank FOIR Limit: 60%` (triggered because income $\ge \text{₹50,000}$).
* **Question 2 (Mandatory Living Expenses)**: *"What are your non-negotiable living essentials (rent, groceries, utilities, tuition)?"*
  * **Priya's Input**: `₹45,000`
  * *App Dynamic Feedback*: Green safety callout displays: `15% Emergency Buffer: Our engine will automatically ring-fence ₹22,500/mo before computing your safe borrowing limit.`

#### Stage 2: Existing Debt Obligations
* **Question 3 (Current EMIs)**: *"What are your current monthly ongoing loan EMIs and minimum dues?"*
  * **Priya's Input**: `₹15,000`
  * *App Dynamic Feedback*: Live FOIR telemetry gauge displays:
    * **Current Baseline FOIR**: `10.0%`
    * **Status Pill**: `Low debt load (Green)`
    * **Contextual Audit**: *"Low debt load. You have significant room for credit origination."*

#### Stage 3: Target Facility & Credit Tier
* **Question 4 (Requested Principal)**: *"What is your target loan facility amount?"*
  * **Priya's Input**: `₹8,00,000`
  * *Amortization Baseline*: Fixed 48-month reducing-balance schedule.
* **Question 5 (Credit Bureau Tier)**: *"Select your credit bureau standing tier:"*
  * **Priya's Selection**: `750+ (Prime Corporate)`
  * *Card Highlight*: Lowest Spread • `10.5% – 12.0% p.a.` • `1.0% fee benchmark`.

*(Priya clicks **"Run Full Debt Audit"** $\rightarrow$ 2-second high-trust analysis animation completes multi-stage checks).*

---

### 3. The Four Outputs Rendered for Priya

```
┌────────────────────────────────────────────────────────────────────────┐
│ OUTPUT 1: VERDICT BANNER                                              │
│ [CLEAR TO BORROW]  Projected FOIR: 23.7%                               │
│ Headline: Clear to Borrow — Prudent Financial Capacity                 │
│ Detail: Your requested loan installment of ₹20,579/mo comfortably fits │
│ within your available safe capacity of ₹67,500/mo. Total projected     │
│ FOIR remains disciplined at 23.7%, maintaining your 15% emergency       │
│ liquidity reserve.                                                     │
│ Capacity Bar: [████████░░░░░░░░░░░░░░░░░░░░░░░] 23.7% vs 60.0% Bank Cap│
└────────────────────────────────────────────────────────────────────────┘
```

#### Output 1: Verdict Banner
* **Verdict Classification**: 🟢 **`CLEAR_TO_BORROW`**
* **Projected Total Household FOIR**: `23.7%` (Well below bank 60% hard ceiling).
* **Verdict Headline**: `Clear to Borrow — Prudent Financial Capacity`
* **Verdict Reason**: *"Your requested loan installment of ₹20,579/mo comfortably fits within your available safe capacity of ₹67,500/mo. Total projected FOIR remains disciplined at 23.7%, maintaining your 15% emergency liquidity reserve."*

#### Output 2: Maximum Amount Comparison (Prudence Delta)
* **Bank's Push Sanction Limit**: ~~`₹29,15,533`~~ (Strikethrough / Warning)
  * *Context*: Banks use aggressive 60% FOIR ceiling ($\text{Max Total EMI} = \text{₹90,000}$, allowing new EMI of ₹75,000/mo) designed to push high loan volumes.
* **Priya's Safe Limit**: **`₹26,23,980`**
  * *Context*: Ring-fences ₹45,000 living costs and ₹22,500/mo emergency cash buffer.
* **Prudence Delta**: Bank pushes **+₹2,91,553** beyond her safe limit, but since Priya is only asking for **₹8,00,000**, she is borrowing at less than 31% of her solvent capacity.

#### Output 3: Fair Rate Corridor & All-in APR
* **Credit Classification**: `Prime Corporate (750+)`
* **Fair Base Rate Range**: `10.50% – 12.00% p.a.` (Evaluation Base Rate: `10.75%`)
* **Upfront Processing Fee Benchmark**: `1.00%` (₹8,000)
* **True All-in APR (48-Mo. Amortized)**: **`11.00% APR`** ($10.75\% + \frac{1.0\%}{4}$)

#### Output 4: EMI Ceiling & 15% Stress Test
* **Maximum Safe Monthly EMI**: **`₹67,500 / month safe`**
* **Requested Loan EMI**: `₹20,579 / month`
* **15% Income Shock Stress-Test**: 🟢 **`PASSED`**
  * *Stressed Income (-15%)*: `₹1,27,500 / month`
  * *Total Outflows with New Loan*: `₹15,000 + ₹20,579 + ₹45,000 = ₹80,579`
  * *Remaining Surplus Cushion*: **`+₹46,921 / month`**
  * *Narrative*: *"If your monthly income declines by 15% to ₹1,27,500, your household will still retain a surplus cushion of ₹46,921/mo after paying all living costs and the new EMI."*

---

### 4. Priya's Pre-Sanction Negotiation Card

```
┌────────────────────────────────────────────────────────────────────────┐
│ SOVEREIGN MANDATE • BORROWER DOSSIER                 [AUDIT VERIFIED]  │
│ Pre-Sanction Negotiation Card                                          │
│ Ref: MANDATE-8821-48M • Under RBI Fair Practices Code                  │
├────────────────────────────────────────────────────────────────────────┤
│ EXECUTIVE MANDATE TERMS                                                │
│ Target Benchmark Rate:               10.50% – 12.00% p.a.              │
│ Max Acceptable Processing Fee:       1.00% (Capped at ₹10,000 + GST)   │
│ True All-in APR Ceiling:             11.00% APR                        │
│ Foreclosure / Prepayment Penalty:    0.00% (Mandatory Floating Rate)   │
├────────────────────────────────────────────────────────────────────────┤
│ 3 DATA-BACKED BRANCH COUNTER-ARGUMENTS                                 │
│ 1. Low Risk FOIR: Proposed loan installment brings total household      │
│    FOIR to 23.7%, well under the bank's maximum allowable threshold    │
│    of 60%.                                                             │
│ 2. Ring-Fenced Solvency: Borrower maintains a strict ₹22,500/mo (15%)  │
│    liquid emergency cushion, proving high resilience against shocks.   │
│ 3. Credit Spread Discipline: Credit profile (Prime Corporate (750+))    │
│    warrants benchmark corridor of 10.5%–12%, with fee capped at 1%.    │
├────────────────────────────────────────────────────────────────────────┤
│ VERBATIM BRANCH SCRIPT (Read to Loan Officer):                         │
│ "I am applying for a sanction of ₹8,00,000 over 48 months. Based on    │
│ verified monthly cashflow, my total debt-to-income ratio is 23.7%,     │
│ which complies with RBI prudent underwriting. My credit profile falls  │
│ under Prime Corporate (750+), qualifying for your prime corridor of    │
│ 10.5% to 12% with processing fees capped at 1%. I am ready to formalize│
│ if these terms are matched."                                           │
└────────────────────────────────────────────────────────────────────────┘
```

#### Priya's Branch Strategy:
1. **The Bank's Upsell Trap**: When Priya visits her relationship manager at HDFC/ICICI, the officer exclaims: *"Madam, your pre-approved limit is ₹28 Lakhs! Why only ₹8 Lakhs? Take ₹20 Lakhs for a luxury vacation!"*
2. **The Rebuttal**: Priya presents her printed dossier. She shows she will not accept a single rupee above ₹8,00,000.
3. **Fee Negotiation**: The bank initially tries to charge 2.0% processing fee (₹16,000). Priya quotes Term 2: *"My bureau score is 785. The prime corridor benchmark fee is 1.0% (₹8,000). Match it or I execute through SBI."* The bank waives 50% of the fee.

---

## 🟡 Case 2: Ravi Kumar (Borrow Less)

### 1. Persona Profile & Context
* **Demographics**: 34 years old, Operations Manager at a logistics company in Pune, supporting dependent parents, his spouse, and a 5-year-old child.
* **Financial Background**: Stable take-home income of ₹75,000/month. Household living costs are non-trivial (₹38,000/mo covering apartment rent in Wakad, school tuition, groceries, and elderly parent medications). He has ongoing two-wheeler and laptop EMIs totaling ₹12,000/month.
* **Borrowing Objective**: Applying for an ambitious ₹12,00,000 personal loan facility to assist his younger brother's destination wedding and pay for family medical contingencies.
* **Credit Standing**: Bureau Score: 724 (Good Standing, `700–749`). Reliable track record with occasional credit utilization up to 45%.

---

### 2. The Questions The App Asked Ravi

#### Stage 1: Household Cashflow
* **Question 1 (Net Monthly Income)**: *"What is your verified net monthly take-home earnings?"*
  * **Ravi's Input**: `₹75,000`
  * *App Dynamic Feedback*: `Bank FOIR Limit: 60%`
* **Question 2 (Mandatory Living Expenses)**: *"What are your non-negotiable living essentials?"*
  * **Ravi's Input**: `₹38,000`
  * *App Dynamic Feedback*: `15% Emergency Buffer: ₹11,250/mo ring-fenced.`

#### Stage 2: Existing Debt Obligations
* **Question 3 (Current EMIs)**: *"What are your current monthly ongoing loan EMIs and minimum dues?"*
  * **Ravi's Input**: `₹12,000`
  * *App Dynamic Feedback*:
    * **Current Baseline FOIR**: `16.0%`
    * **Status Pill**: `Low debt load (Green)`

#### Stage 3: Target Facility & Credit Tier
* **Question 4 (Requested Principal)**: *"What is your target loan facility amount?"*
  * **Ravi's Input**: `₹12,00,000`
* **Question 5 (Credit Bureau Tier)**: *"Select your credit bureau standing tier:"*
  * **Ravi's Selection**: `700–749 (Good Standing)`
  * *Card Highlight*: Standard EBLR • `12.5% – 14.5% p.a.` • `1.5% fee benchmark`.

---

### 3. The Four Outputs Rendered for Ravi

```
┌────────────────────────────────────────────────────────────────────────┐
│ OUTPUT 1: VERDICT BANNER                                              │
│ [BORROW LESS]  Projected FOIR: 58.9%                                   │
│ Headline: Borrow Less — EMI Exceeds Safe Cushion                       │
│ Detail: Requested loan of ₹12,00,000 demands an EMI of ₹32,193/mo,     │
│ which exceeds your calculated safe surplus ceiling of ₹13,750/mo. We   │
│ recommend capping your loan to ₹5,12,534 to protect household solvency │
│ Capacity Bar: [████████████████████████░░░░░] 58.9% vs 60.0% Bank Cap  │
└────────────────────────────────────────────────────────────────────────┘
```

#### Output 1: Verdict Banner
* **Verdict Classification**: 🟡 **`BORROW_LESS`**
* **Projected Total Household FOIR**: `58.9%` (0.8% below bank hard ceiling—dangerously tight).
* **Verdict Headline**: `Borrow Less — EMI Exceeds Safe Cushion`
* **Verdict Reason**: *"Requested loan of ₹12,00,000 demands an EMI of ₹32,193/mo, which exceeds your calculated safe surplus ceiling of ₹13,750/mo. We recommend capping your loan to ₹5,12,534 to protect household solvency."*

#### Output 2: Maximum Amount Comparison (Prudence Delta)
* **Bank's Push Sanction Limit**: ~~`₹12,30,081`~~ (Strikethrough / Danger)
  * *Context*: At 60% FOIR, the bank allows a total EMI of ₹45,000. Since Ravi only pays ₹12,000 currently, the bank willingly sanctions a ₹33,000/mo EMI, granting the entire ₹12,00,000 ask!
* **Ravi's Safe Limit**: **`₹5,12,534`**
  * *Context*: Ring-fences his ₹38,000 living costs and ₹11,250 emergency reserve. His genuine monthly surplus is only **₹13,750/mo**.
* **Prudence Delta**: The bank is pushing **₹7,17,547 of toxic over-leverage** onto Ravi.

#### Output 3: Fair Rate Corridor & All-in APR
* **Credit Classification**: `Good Standing (700–749)`
* **Fair Base Rate Range**: `12.50% – 14.50% p.a.` (Evaluation Base Rate: `13.00%`)
* **Upfront Processing Fee Benchmark**: `1.50%`
* **True All-in APR (48-Mo. Amortized)**: **`13.38% APR`** ($13.00\% + \frac{1.5\%}{4}$)

#### Output 4: EMI Ceiling & 15% Stress Test
* **Maximum Safe Monthly EMI**: **`₹13,750 / month safe`**
* **Requested Loan EMI**: `₹32,193 / month` (Exceeds safe capacity by ₹18,443/mo!)
* **15% Income Shock Stress-Test**: 🔴 **`FAILED`**
  * *Stressed Income (-15%)*: `₹63,750 / month`
  * *Total Outflows with New Loan*: `₹12,000 + ₹32,193 + ₹38,000 = ₹82,193`
  * *Monthly Cashflow Deficit*: **`-₹18,443 / month`**
  * *Narrative*: *"A 15% income contraction to ₹63,750 would push your budget into a deficit of -₹18,443/mo. You would need to dip into savings to service this loan."*

---

### 4. Ravi's Pre-Sanction Negotiation Card

```
┌────────────────────────────────────────────────────────────────────────┐
│ SOVEREIGN MANDATE • BORROWER DOSSIER                 [AUDIT VERIFIED]  │
│ Pre-Sanction Negotiation Card                                          │
│ Ref: MANDATE-8821-48M • Under RBI Fair Practices Code                  │
├────────────────────────────────────────────────────────────────────────┤
│ EXECUTIVE MANDATE TERMS                                                │
│ Target Benchmark Rate:               12.50% – 14.50% p.a.              │
│ Max Acceptable Processing Fee:       1.50% (Capped at ₹10,000 + GST)   │
│ True All-in APR Ceiling:             13.38% APR                        │
│ Foreclosure / Prepayment Penalty:    0.00% (Mandatory Floating Rate)   │
├────────────────────────────────────────────────────────────────────────┤
│ 3 DATA-BACKED BRANCH COUNTER-ARGUMENTS                                 │
│ 1. Low Risk FOIR: Proposed loan installment brings total household      │
│    FOIR to 58.9%, well under the bank's maximum allowable threshold    │
│    of 60%.                                                             │
│ 2. Ring-Fenced Solvency: Borrower maintains a strict ₹11,250/mo (15%)  │
│    liquid emergency cushion, proving high resilience against shocks.   │
│ 3. Credit Spread Discipline: Credit profile (Good Standing (700–749))  │
│    warrants benchmark corridor of 12.5%–14.5%, with fee capped at 1.5%.│
├────────────────────────────────────────────────────────────────────────┤
│ VERBATIM BRANCH SCRIPT (Read to Loan Officer):                         │
│ "I am applying for a sanction of ₹12,00,000 over 48 months. Based on   │
│ verified monthly cashflow, my total debt-to-income ratio is 58.9%,     │
│ which complies with RBI prudent underwriting. My credit profile falls  │
│ under Good Standing (700–749), qualifying for your prime corridor of   │
│ 12.5% to 14.5% with processing fees capped at 1.5%. I am ready to      │
│ formalize if these terms are matched."                                 │
└────────────────────────────────────────────────────────────────────────┘
```

#### Ravi's Life-Saving Decision:
* When the loan sales agent calls saying, *"Sir, congratulations, ₹12 Lakhs is approved! Just sign here,"* Ravi reviews Output 4 and sees the **-₹18,443/month deficit**.
* He realizes that if his company pauses overtime or his father falls ill, his family cannot buy groceries.
* He uses the app's **Recalibrate** feature and downsizes his loan request to **₹5,00,000**, reducing his EMI to ₹13,414/mo—fitting safely inside his surplus without risking insolvency.

---

## 🔴 Case 3: Anita Desai (Do Not Borrow)

### 1. Persona Profile & Context
* **Demographics**: 31 years old, freelance UI/UX designer and brand consultant in Bandra, Mumbai.
* **Financial Background**: Irregular monthly freelance earnings averaging ₹48,000/month. Urban living expenses in Mumbai (flat-share rent, groceries, co-working desk, utilities) consume ₹28,000/mo.
* **Debt Trap**: Over the past 18 months, she financed design workstations and high-interest credit card debt, now paying ₹16,000/month across minimum due obligations.
* **Borrowing Objective**: Seeking a ₹4,00,000 personal loan to consolidate her credit card debt and buy high-end rendering gear.
* **Credit Standing**: Bureau Score: 668 (`sub-700`, Sub-Prime High Spread). Several 30-day delinquencies on two credit cards due to delayed client payments.

---

### 2. The Questions The App Asked Anita

#### Stage 1: Household Cashflow
* **Question 1 (Net Monthly Income)**: *"What is your verified net monthly take-home earnings?"*
  * **Anita's Input**: `₹48,000`
  * *App Dynamic Feedback*: `Bank FOIR Limit: 50%` (Automatically clamped to 50% because income $< \text{₹50,000}$).
* **Question 2 (Mandatory Living Expenses)**: *"What are your non-negotiable living essentials?"*
  * **Anita's Input**: `₹28,000`
  * *App Dynamic Feedback*: `15% Emergency Buffer: ₹7,200/mo ring-fenced.`

#### Stage 2: Existing Debt Obligations
* **Question 3 (Current EMIs)**: *"What are your current monthly ongoing loan EMIs and minimum dues?"*
  * **Anita's Input**: `₹16,000`
  * *App Dynamic Feedback*:
    * **Current Baseline FOIR**: `33.3%`
    * **Status Pill**: `Low debt load (Green)` (Hovering just below the 35% amber boundary).

#### Stage 3: Target Facility & Credit Tier
* **Question 4 (Requested Principal)**: *"What is your target loan facility amount?"*
  * **Anita's Input**: `₹4,00,000`
* **Question 5 (Credit Bureau Tier)**: *"Select your credit bureau standing tier:"*
  * **Anita's Selection**: `Sub-700 (High Risk)`
  * *Card Highlight*: Risk Premium • `16.0% – 20.0% p.a.` • `2.5% fee benchmark`.

---

### 3. The Four Outputs Rendered for Anita

```
┌────────────────────────────────────────────────────────────────────────┐
│ OUTPUT 1: VERDICT BANNER                                              │
│ [DO NOT BORROW]  Projected FOIR: 57.6%                                 │
│ Headline: Do Not Borrow — Budget Exhaustion                            │
│ Detail: Your current EMIs (₹16,000) and living expenses (₹28,000)      │
│ plus essential 15% emergency reserve (₹7,200) already consume 106.7%   │
│ of your income. Taking any new debt introduces critical default risk.  │
│ Capacity Bar: [█████████████████████████░░░░] 57.6% vs 50.0% Bank Cap  │
└────────────────────────────────────────────────────────────────────────┘
```

#### Output 1: Verdict Banner
* **Verdict Classification**: 🔴 **`DO_NOT_BORROW`**
* **Projected Total Household FOIR**: `57.6%` (Exceeds bank 50% FOIR ceiling by 7.6%).
* **Verdict Headline**: `Do Not Borrow — Budget Exhaustion`
* **Verdict Reason**: *"Your current EMIs (₹16,000) and living expenses (₹28,000) plus essential 15% emergency reserve (₹7,200) already consume 106.7% of your income. Taking any new debt introduces critical default risk."*

#### Output 2: Maximum Amount Comparison (Prudence Delta)
* **Bank's Push Sanction Limit**: ~~`₹2,74,778`~~ (Strikethrough / Predatory Trap)
  * *Context*: An unscrupulous NBFC or digital fintech app would still approve up to ₹2,74,778 (allocating up to the ₹8,000 gap between her current ₹16k EMI and the ₹24k bank cap), completely ignoring her ₹28,000 living costs!
* **Anita's Safe Limit**: **`₹0`**
  * *Context*: Total committed outgoings ($\text{₹16,000} + \text{₹28,000} + \text{₹7,200} = \text{₹51,200}$) already exceed her ₹48,000 income by ₹3,200 every month.
* **Prudence Delta**: Borrower Copilot blocks **₹2,74,778 of predatory credit**, protecting Anita from immediate bankruptcy.

#### Output 3: Fair Rate Corridor & All-in APR
* **Credit Classification**: `Sub-Prime High Spread (<700)`
* **Fair Base Rate Range**: `16.00% – 20.00% p.a.` (Evaluation Base Rate: `17.50%`)
* **Upfront Processing Fee Benchmark**: `2.50%` (₹10,000)
* **True All-in APR (48-Mo. Amortized)**: **`18.13% APR`** ($17.50\% + \frac{2.5\%}{4}$)

#### Output 4: EMI Ceiling & 15% Stress Test
* **Maximum Safe Monthly EMI**: **`-₹3,200 / month safe (Deficit)`**
* **Requested Loan EMI**: `₹11,646 / month`
* **15% Income Shock Stress-Test**: 🔴 **`FAILED`**
  * *Stressed Income (-15%)*: `₹40,800 / month`
  * *Total Outflows with New Loan*: `₹16,000 + ₹11,646 + ₹28,000 = ₹55,646`
  * *Monthly Cashflow Deficit*: **`-₹14,846 / month`**
  * *Narrative*: *"A 15% income contraction to ₹40,800 would push your budget into a deficit of -₹14,846/mo. You would need to dip into savings to service this loan."*

---

### 4. Anita's Pre-Sanction Negotiation Card

```
┌────────────────────────────────────────────────────────────────────────┐
│ SOVEREIGN MANDATE • BORROWER DOSSIER                 [AUDIT VERIFIED]  │
│ Pre-Sanction Negotiation Card                                          │
│ Ref: MANDATE-8821-48M • Under RBI Fair Practices Code                  │
├────────────────────────────────────────────────────────────────────────┤
│ EXECUTIVE MANDATE TERMS                                                │
│ Target Benchmark Rate:               16.00% – 20.00% p.a.              │
│ Max Acceptable Processing Fee:       2.50% (Capped at ₹10,000 + GST)   │
│ True All-in APR Ceiling:             18.13% APR                        │
│ Foreclosure / Prepayment Penalty:    0.00% (Mandatory Floating Rate)   │
├────────────────────────────────────────────────────────────────────────┤
│ 3 DATA-BACKED BRANCH COUNTER-ARGUMENTS                                 │
│ 1. Low Risk FOIR: Proposed loan installment brings total household      │
│    FOIR to 57.6%, exceeding the bank's allowable threshold of 50.0%.  │
│ 2. Ring-Fenced Solvency: Borrower maintains a strict ₹7,200/mo (15%)   │
│    liquid emergency cushion, proving high resilience against shocks.   │
│ 3. Credit Spread Discipline: Credit profile (Sub-Prime (<700))         │
│    warrants benchmark corridor of 16%–20%, with fee capped at 2.5%.   │
├────────────────────────────────────────────────────────────────────────┤
│ VERBATIM BRANCH SCRIPT (Read to Loan Officer):                         │
│ "I am applying for a sanction of ₹4,00,000 over 48 months. Based on    │
│ verified monthly cashflow, my total debt-to-income ratio is 57.6%,     │
│ which complies with RBI prudent underwriting. My credit profile falls  │
│ under Sub-Prime High Spread (<700), qualifying for your prime corridor │
│ of 16% to 20% with processing fees capped at 2.5%. I am ready to       │
│ formalize if these terms are matched."                                 │
└────────────────────────────────────────────────────────────────────────┘
```

#### Anita's Intervention Outcome:
* **The Reality Check**: Rather than walking into another predatory fintech quick-loan trap charging 28% reducing or 16% flat, Borrower Copilot stops Anita in her tracks.
* **The Action Plan**: The audit proves that taking a new ₹4 Lakh loan at ₹11,646/mo will plunge her into severe default within 60 days. Instead of borrowing, Anita contacts her primary card issuer to convert her existing ₹16,000 monthly dues into a 36-month low-interest debt consolidation plan, reducing her monthly outflow to ₹5,500 and restoring household cashflow solvency.

---

## 📊 Summary Comparison Across All Three Personas

| Metric / Dimension | Priya Sharma | Ravi Kumar | Anita Desai |
| :--- | :--- | :--- | :--- |
| **Net Income** | ₹1,50,000 | ₹75,000 | ₹48,000 |
| **Living Expenses** | ₹45,000 | ₹38,000 | ₹28,000 |
| **Current EMIs** | ₹15,000 | ₹12,000 | ₹16,000 |
| **Emergency Buffer (15%)** | ₹22,500 | ₹11,250 | ₹7,200 |
| **Safe Monthly Capacity** | **+₹67,500/mo** | **+₹13,750/mo** | **-₹3,200/mo (Deficit)** |
| **Requested Loan** | ₹8,00,000 | ₹12,00,000 | ₹4,00,000 |
| **Requested Loan EMI** | ₹20,579/mo | ₹32,193/mo | ₹11,646/mo |
| **Bank Sanction Push Limit** | ~~₹29,15,533~~ | ~~₹12,30,081~~ | ~~₹2,74,778~~ |
| **Borrower Safe Limit** | **₹26,23,980** | **₹5,12,534** | **₹0** |
| **Projected FOIR** | **23.7%** | **58.9%** | **57.6%** |
| **Credit Tier** | `750+` (Prime) | `700–749` (Good) | `sub-700` (Sub-Prime) |
| **All-in APR** | **11.00% APR** | **13.38% APR** | **18.13% APR** |
| **-15% Stress Test** | 🟢 **PASSED (+₹46,921)** | 🔴 **FAILED (-₹18,443)** | 🔴 **FAILED (-₹14,846)** |
| **System Verdict** | 🟢 **`CLEAR_TO_BORROW`** | 🟡 **`BORROW_LESS`** | 🔴 **`DO_NOT_BORROW`** |
