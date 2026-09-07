# RULES.md • Underwriting Rules, Thresholds, Bands & Assumptions

> **Authoritative Specification & Mathematical Framework for Borrower Copilot**  
> *Every rule, threshold, band, and assumption used in the Borrower Copilot financial engine and underwriting model is documented below. This document is maintained and audited with the same rigor as the codebase.*

---

## 📑 Table of Contents
1. [Core Philosophy & Architecture](#1-core-philosophy--architecture)
2. [Master Rule Table: What · Value · Why · Source](#2-master-rule-table)
3. [Underwriting Formulas & Actuarial Mechanics](#3-underwriting-formulas--actuarial-mechanics)
4. [Credit Tier & All-in APR Matrix](#4-credit-tier--all-in-apr-matrix)
5. [Decision State Machine (Verdict Engine)](#5-decision-state-machine-verdict-engine)
6. [Stress-Testing & Shock Modeling](#6-stress-testing--shock-modeling)
7. [Pre-Sanction Mandate & Negotiation Guardrails](#7-pre-sanction-mandate--negotiation-guardrails)

---

## 1. Core Philosophy & Architecture

Commercial banking platforms and consumer loan aggregators optimize for **gross loan disbursement volume**. Their underwriting models are calibrated to lend the maximum amount that a borrower can mathematically service without immediate default—often consuming **50% to 60% of gross salary** while treating household living expenses as zero.

**Borrower Copilot** reverses this power asymmetry. It acts as an adversarial auditor for the borrower:
1. It ring-fences non-negotiable living survival costs and an untouchable **15% emergency liquidity reserve**.
2. It calculates a **Dual Capacity Contrast**: exposing the dangerous delta between what the bank wants to push and what the household can safely shoulder.
3. It amortizes hidden upfront processing fees to expose the true **All-in APR**.
4. It subjects the proposed loan to a mandatory **15% income contraction stress-test**.

---

## 2. Master Rule Table

The following table documents every parameter, ratio, threshold, and operational assumption embedded within [`src/utils/financialEngine.ts`](file:///c:/Users/mdirf/Desktop/lokta/src/utils/financialEngine.ts) and the user interface.

| What | Value | Why | Source or "My Judgement" |
| :--- | :--- | :--- | :--- |
| **Bank FOIR Ceiling (Low Income)** | `50%` of Net Monthly Income | Lower-income households ($< \text{₹50,000/mo}$) spend a significantly higher percentage of earnings on essential survival necessities (food, shelter, energy). A 50% debt cap prevents catastrophic default on basic living needs. | **RBI Master Direction on Retail Lending & Indian Scheduled Commercial Banks (SBI, HDFC Bank, ICICI Bank underwriting guidelines)** |
| **Bank FOIR Ceiling (Standard/High Income)** | `60%` of Net Monthly Income | Higher-income households ($\ge \text{₹50,000/mo}$) have greater absolute discretionary surplus; commercial banks allow debt serviceability to absorb up to 60% of net in-hand cashflow. | **Standard Indian Commercial Banking Practice (Retail Salaried Credit Manuals)** |
| **Income Threshold for FOIR Step-Up** | `₹50,000` Net Monthly Take-Home | Marks the standard institutional transition boundary in urban/semi-urban India between entry-level wage earners and middle-class salaried professionals with resilient disposable surplus. | **Indian Credit Bureau & Retail Banking Benchmark** |
| **Emergency Liquidity Buffer Rate** | `15%` of Net Monthly Income | Ring-fences approximately 1.8 months of net annual income into an untouchable cash cushion for health crises, sudden job transitions, or unexpected family emergencies before any new debt is committed. Lenders routinely ignore living costs and emergency savings; this rule enforces personal solvency. | **My Judgement** (Consumer-protection underwriting standard derived from CFP liquidity principles and Indian household cash volatility) |
| **Mandatory Living Expenses Inclusion** | Explicit user-declared monthly sum ($\text{₹5,000}$ to $\text{₹2,00,000}$) | Conventional lenders assume living costs can be compressed to zero during loan servicing. Borrower Copilot treats housing, groceries, utilities, and school fees as senior to unsecured debt service. | **My Judgement** (Ethical solvency rule: debt cannot be serviced out of household starvation) |
| **Total Committed Household Outgoings** | `Current EMIs + Living Expenses + 15% Emergency Buffer` | Establishes the true baseline non-discretionary commitments of the household before computing borrowing headroom. | **My Judgement** |
| **Borrower Safe Monthly Capacity** | `Net Monthly Income - Total Committed Household Outgoings` | Discretionary monthly surplus genuinely available to service new debt without exhausting cash buffers or sacrificing living standards. | **My Judgement** |
| **Evaluation Loan Tenure** | `48 Months` (4 Years) | The empirical sweet spot for unsecured personal and consumer loans in India. Tenures $< 36$ months create artificially high monthly EMIs that fail FOIR; tenures $> 60$ months generate disproportionate compounding interest profits for banks. | **Indian Retail Banking Benchmark (Median personal loan tenure at SBI, HDFC, Axis Bank)** |
| **Amortization Engine** | Standard Monthly Compounding Reducing-Balance Amortization | Ensures interest is levied strictly on the declining principal balance month-by-month. Flat-rate or rule-of-78 schemes mask true interest and are legally barred by RBI. | **RBI Master Direction on Fair Practices Code for Lenders & Actuarial Compounding Standard** |
| **Prime Corporate (`750+`) Base Rate** | `10.75% p.a.` (Corridor: `10.50% – 12.00%`) | Prime borrowers with spotless credit bureau repayment history receive the lowest institutional spread over the RBI External Benchmark Lending Rate (EBLR/Repo). Repo rate at ~6.50% + 4.00% to 4.25% bank spread. | **RBI EBLR Repo-Linked Rate Guidelines & Tier-1 PSU/Private Bank Rate Cards** |
| **Prime Corporate (`750+`) Processing Fee** | `1.00%` of Principal | Prime low-risk accounts require minimal manual underwriting or field verification, justifying minimal administrative processing overhead. | **SBI / HDFC Bank Prime Salaried Fee Schedules** |
| **Good Standing (`700–749`) Base Rate** | `13.00% p.a.` (Corridor: `12.50% – 14.50%`) | Accounts with acceptable credit histories but minor credit utilization spikes or shorter bureau depth are assessed standard retail spreads (+225 bps over prime). | **TransUnion CIBIL Risk Grade 2 & Private Sector Bank Median Personal Loan Rates** |
| **Good Standing (`700–749`) Processing Fee** | `1.50%` of Principal | Standard administrative processing and bureau validation fee. | **Industry Standard (ICICI, Axis Bank, Kotak Mahindra Bank)** |
| **Sub-Prime High Spread (`<700`) Base Rate** | `17.50% p.a.` (Corridor: `16.00% – 20.00%`) | Accounts exhibiting past 30+ DPD (Days Past Due), high credit card revolving balances, or multiple hard inquiries are charged a heavy risk premium (+675 bps over prime). | **NBFC Retail Unsecured Credit Pricing Guidelines & RBI Risk-Based Pricing Framework** |
| **Sub-Prime High Spread (`<700`) Processing Fee** | `2.50%` of Principal | Compensates lender for rigorous manual verification, income re-validation, and heightened initial default provisioning. | **NBFC / Digital Lending Market Average (Bajaj Finance, Tata Capital)** |
| **Unknown / Unrated Base Rate** | `14.00% p.a.` (Corridor: `13.50% – 15.50%`) | New-to-Credit (NTC) borrowers without a bureau track record are priced at the risk-neutral retail market median. | **My Judgement** (Prudent midpoint avoiding predatory sub-prime rates while acknowledging lack of prime preferential pricing) |
| **Unknown / Unrated Processing Fee** | `2.00%` of Principal | Baseline administrative underwriting fee for unrated profiles. | **Indian Retail Banking Median** |
| **All-in APR Calculation** | $\text{Base Rate} + \frac{\text{Processing Fee } \%}{\text{Tenure in Years}} = \text{Base Rate} + \frac{\text{Processing Fee } \%}{4}$ | Upfront processing fees are deducted directly from loan disbursements, reducing net received proceeds. Amortizing this one-time fee over the 4-year lifecycle reveals the true effective annual cost of borrowing. | **RBI Master Direction on Digital Lending (2022) & Master Direction on Key Fact Statement (KFS)** |
| **Processing Fee Absolute Cap** | `₹10,000 + GST` | Administrative loan documentation, KYC authentication, and credit bureau API queries incur a fixed cost. Charging percentage fees on large loans (e.g., 2% on ₹20 Lakhs = ₹40,000) is predatory fee extraction. | **My Judgement** (Consumer advocacy cap modeled on public sector bank ceiling policies) |
| **Foreclosure / Prepayment Penalty** | `0.00%` (Zero Penalty) | Borrowers must retain sovereign freedom to prepay or refinance debt without exit barriers once liquidity improves. | **RBI Circular DBOD.No.Dir.BC.107/13.03.00/2011-12 (Mandatory 0% foreclosure on floating rate retail loans to individual borrowers)** |
| **Economic Shock Magnitude (Stress Test)** | `-15%` Income Drop | Simulates real-world household shocks: corporate restructuring, variable pay cuts, freelance client loss, or temporary health leave. | **My Judgement** (Macroprudential stress-test adapted from Basel III retail stress frameworks) |
| **Stress Test Solvency Condition** | $\text{Stressed Surplus} \ge 0$ | If a 15% income contraction leaves net cashflow $\ge 0$ after paying current EMIs, the new requested EMI, and essential living costs, the loan passes. If negative, it fails. | **My Judgement** |
| **Verdict: `DO_NOT_BORROW`** | $\text{Borrower Safe Monthly Capacity} \le 0$ | Current commitments already exhaust or exceed 100% of income. Taking any incremental debt initiates an immediate debt spiral and guarantees default. | **My Judgement** (Zero-tolerance default prevention) |
| **Verdict: `BORROW_LESS`** | $\text{Requested Loan EMI} > \text{Borrower Safe Monthly Capacity}$ (and $\text{Capacity} > 0$) | Household has legitimate positive cashflow surplus, but the requested loan principal generates an EMI that breaches the safe buffer. Downsizing to `Borrower Safe Limit` preserves solvency. | **My Judgement** (Responsible credit rightsizing) |
| **Verdict: `CLEAR_TO_BORROW`** | $\text{Requested Loan EMI} \le \text{Borrower Safe Monthly Capacity}$ | The proposed installment fits comfortably within available discretionary surplus while maintaining the 15% liquid reserve intact. | **My Judgement** |
| **Current Baseline FOIR: Green Zone** | $\text{FOIR} \le 35\%$ | Debt load is highly manageable. Ample institutional capacity remains. | **Indian Banking Credit Scoring Norms** |
| **Current Baseline FOIR: Amber Zone** | $35\% < \text{FOIR} \le 50\%$ | Moderate leverage. Additional borrowing should be strictly restricted. | **Indian Banking Credit Scoring Norms** |
| **Current Baseline FOIR: Rose Zone** | $\text{FOIR} > 50\%$ | Dangerous leverage. Household debt service already consumes over half of net income. | **RBI Prudent Lending Warning Band** |
| **Input Slider: Net Monthly Income** | Range: `₹20,000` to `₹5,00,000` (Step: `₹5,000`) | Covers $>95\%$ of formal salaried and self-employed retail loan applicants across Tier-1, Tier-2, and Tier-3 Indian cities. | **My Judgement** (UI ergonomics & Indian income percentiles) |
| **Input Slider: Mandatory Living Costs** | Range: `₹5,000` to `₹2,00,000` (Step: `₹2,000`) | Accommodates single young earners up to large joint-family urban households. | **My Judgement** |
| **Input Slider: Current Monthly EMIs** | Range: `₹0` to `₹1,50,000` (Step: `₹1,000`) | Supports completely debt-free applicants up to heavily leveraged multi-loan borrowers. | **My Judgement** |
| **Input Slider: Requested Loan Amount** | Range: `₹50,000` to `₹50,00,000` (Step: `₹50,000`) | Spans micro personal loans, two-wheeler/car down payments, family medical loans, up to large personal/renovation facilities. | **My Judgement** |
| **High-Trust Analysis Animation Delay** | `2,000ms` (2.0 Seconds) | Instant client-side computation feels trivial and dismissive to users seeking high-stakes financial validation. A calibrated 2-second delay communicating sequential audit checks builds user trust and gravitas. | **My Judgement** (UX psychology & behavioral finance engineering) |

---

## 3. Underwriting Formulas & Actuarial Mechanics

### 3.1. Standard Reducing-Balance Monthly EMI Calculation
Monthly installments are calculated using the continuous reducing-balance amortization formula:

$$EMI = \frac{P \cdot r \cdot (1 + r)^n}{(1 + r)^n - 1}$$

Where:
* $P$ = Loan Principal in Indian Rupees ($\text{₹}$)
* $r$ = Periodic monthly interest rate: $\frac{\text{Annual Interest Rate \%}}{12 \times 100}$
* $n$ = Loan tenure in months ($n = 48$ months by default)

### 3.2. Reverse Sanction Limit Principal Calculation
To establish the maximum principal a given monthly repayment capacity can support, the engine reverse-solves for $P$:

$$P = \frac{EMI \cdot \left((1 + r)^n - 1\right)}{r \cdot (1 + r)^n}$$

* When $EMI = \text{Bank Max New EMI}$, $P = \text{Bank Sanction Limit}$.
* When $EMI = \text{Borrower Safe Monthly Capacity}$, $P = \text{Borrower Safe Limit}$.

### 3.3. Bank FOIR & Capacity Mechanics
$$\text{Bank Max Total Allowable EMI} = \text{Net Monthly Income} \times \left(\frac{\text{Bank FOIR \%}}{100}\right)$$

$$\text{Bank Max New EMI Capacity} = \max\left(0, \, \text{Bank Max Total Allowable EMI} - \text{Current Monthly EMIs}\right)$$

$$\text{Current FOIR \%} = \left(\frac{\text{Current Monthly EMIs}}{\text{Net Monthly Income}}\right) \times 100$$

$$\text{Projected FOIR \%} = \left(\frac{\text{Current Monthly EMIs} + \text{Requested Loan EMI}}{\text{Net Monthly Income}}\right) \times 100$$

### 3.4. Borrower Safe Capacity Mechanics
$$\text{Emergency Reserve Buffer} = \text{Net Monthly Income} \times 0.15$$

$$\text{Total Committed Outgoings} = \text{Current EMIs} + \text{Mandatory Living Expenses} + \text{Emergency Buffer}$$

$$\text{Borrower Safe Monthly Capacity} = \text{Net Monthly Income} - \text{Total Committed Outgoings}$$

$$\text{Borrower Safe Limit} = \begin{cases} 
\text{calculatePrincipalFromEMI}(\text{Safe Capacity}, \, r_{\text{base}}, \, 48), & \text{if Safe Capacity} > 0 \\ 
0, & \text{if Safe Capacity} \le 0 
\end{cases}$$

---

## 4. Credit Tier & All-in APR Matrix

Lenders in India frequently quote a "nominal headline rate" while deducting significant upfront processing fees at disbursement. The Borrower Copilot engine enforces disclosure of the **All-in APR** over a 48-month lifecycle:

$$APR = \text{Base Rate} + \frac{\text{Processing Fee } \%}{4}$$

| Credit Bureau Tier | Credit Profile Description | Fair Base Rate Corridor | Evaluation Base Rate | Benchmark Processing Fee | True All-in APR (48-Mo. Amortized) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`750+`** | **Prime Corporate** (Flawless bureau track record, low utilization) | `10.50% – 12.00% p.a.` | **`10.75%`** | `1.00%` | **`11.00% APR`** |
| **`700–749`** | **Good Standing** (Standard retail profile, minor utilization spikes) | `12.50% – 14.50% p.a.` | **`13.00%`** | `1.50%` | **`13.38% APR`** |
| **`sub-700`** | **Sub-Prime High Spread** (History of DPD, high revolving balances) | `16.00% – 20.00% p.a.` | **`17.50%`** | `2.50%` | **`18.13% APR`** |
| **`unknown`** | **Market Median** (New to Credit / Unrated profile) | `13.50% – 15.50% p.a.` | **`14.00%`** | `2.00%` | **`14.50% APR`** |

---

## 5. Decision State Machine (Verdict Engine)

The engine computes an uncompromising three-state verdict based purely on household cashflow solvency:

```mermaid
flowchart TD
    Start([Borrower Inputs]) --> Calc[Compute Safe Monthly Capacity]
    Calc --> CheckCapacity{Safe Capacity <= 0 ?}
    
    CheckCapacity -- Yes --> Red[Verdict: DO_NOT_BORROW]
    CheckCapacity -- No --> CheckEMI{Requested EMI > Safe Capacity ?}
    
    CheckEMI -- Yes --> Amber[Verdict: BORROW_LESS]
    CheckEMI -- No --> Green[Verdict: CLEAR_TO_BORROW]
```

### State 1: `DO_NOT_BORROW` (Red Status)
* **Trigger Condition**: $\text{Borrower Safe Monthly Capacity} \le 0$
* **Financial Interpretation**: Mandatory living costs, ongoing loan EMIs, and the essential 15% emergency liquidity buffer already consume 100% or more of net earnings.
* **System Action**: Displays immediate high-risk warning. Borrower Safe Limit is set to ₹0. Instructs applicant to consolidate existing debt rather than taking new debt.

### State 2: `BORROW_LESS` (Amber Status)
* **Trigger Condition**: $\text{Requested Loan EMI} > \text{Borrower Safe Monthly Capacity}$ (where $\text{Safe Capacity} > 0$)
* **Financial Interpretation**: The household has a genuine monthly surplus, but the requested loan facility is oversized and would cannibalize the 15% emergency reserve or living standards.
* **System Action**: Unmasks the bank's willingness to over-lend. Automatically caps and recommends the downsized **Borrower Safe Limit** principal.

### State 3: `CLEAR_TO_BORROW` (Green Status)
* **Trigger Condition**: $\text{Requested Loan EMI} \le \text{Borrower Safe Monthly Capacity}$
* **Financial Interpretation**: The proposed installment is fully absorbed by discretionary surplus while keeping the 15% liquid buffer intact and maintaining a compliant FOIR.
* **System Action**: Issues full borrowing clearance and generates pre-sanction branch negotiation leverage.

---

## 6. Stress-Testing & Shock Modeling

Every loan application is subjected to an automatic macroprudential stress-test simulating an involuntary **15% reduction in net monthly earnings**:

$$\text{Stressed Monthly Income} = \text{Net Monthly Income} \times (1 - 0.15) = \text{Net Monthly Income} \times 0.85$$

$$\text{Total Commitments Under Stress} = \text{Current EMIs} + \text{Requested Loan EMI} + \text{Mandatory Living Expenses}$$

$$\text{Stressed Surplus / Deficit} = \text{Stressed Monthly Income} - \text{Total Commitments Under Stress}$$

* **Status: `PASSED`** (if $\text{Stressed Surplus} \ge 0$):
  The household budget remains solvent even during an economic shock without defaulting on the proposed debt or exhausting living essentials.
* **Status: `FAILED`** (if $\text{Stressed Surplus} < 0$):
  A 15% salary drop throws the household budget into an immediate monthly cash deficit. The exact monthly shortfall is highlighted to demonstrate default risk.

---

## 7. Pre-Sanction Mandate & Negotiation Guardrails

The **Pre-Sanction Negotiation Card** synthesizes these underwriting calculations into an actionable legal/negotiating dossier governed by four non-negotiable clauses:

1. **Benchmark Corridor Anchor**: Fixes interest rates strictly within the borrower's credit tier corridor (`minRate` to `maxRate`), barring loan officers from discretionary markup.
2. **Administrative Fee Cap**: Binds processing fees to the institutional benchmark percentage, strictly capped at **₹10,000 + GST**.
3. **Statutory 0% Prepayment Clause**: Invokes RBI Circular `DBOD.No.Dir.BC.107/13.03.00/2011-12` prohibiting prepayment penalties or exit fees on floating-rate individual retail loans.
4. **Verbatim Branch Script**: Formats verified cashflow metrics, projected FOIR, and credit tier definitions into an assertive spoken script for branch meetings.
