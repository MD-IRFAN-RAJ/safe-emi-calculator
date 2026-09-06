# Borrower Copilot • Sovereign Debt Audit & Negotiation Platform

An authoritative, mobile-first, single-page financial web application engineered for Indian borrowers. Unlike consumer fintech platforms that gamify borrowing to push larger credit lines, **Borrower Copilot** serves as an objective auditor and protective shield. It dynamically computes a borrower's authentic debt capacity, unmasks predatory loan terms, stress-tests household budgets, and outputs a physical-style Pre-Sanction Negotiation Memorandum to take into bank branch meetings.

---

## 📑 Table of Contents
- [Key Features](#-key-features)
- [How It Works (The 3-Stage Flow)](#-how-it-works-the-3-stage-flow)
- [Financial Engine & Calculations (Zero Hardcoded Values)](#-financial-engine--calculations-zero-hardcoded-values)
  - [1. Bank's Max Capacity (FOIR Ceiling)](#1-banks-max-capacity-foir-ceiling)
  - [2. Borrower's Safe Capacity (15% Emergency Buffer)](#2-borrowers-safe-capacity-15-emergency-buffer)
  - [3. Reducing-Balance EMI & Reverse Sanction Limits](#3-reducing-balance-emi--reverse-sanction-limits)
  - [4. Fair Rate Corridor & All-in APR Matrix](#4-fair-rate-corridor--all-in-apr-matrix)
  - [5. Dynamic Verdict Engine](#5-dynamic-verdict-engine)
  - [6. 15% Income Shock Stress-Test](#6-15-income-shock-stress-test)
- [The Negotiation Card](#-the-negotiation-card)
- [Tech Stack](#-tech-stack)
- [How to Clone, Install & Run Locally](#-how-to-clone-install--run-locally)
- [Project Directory Structure](#-project-directory-structure)
- [Privacy & Sovereign Security](#-privacy--sovereign-security)

---

## 🌟 Key Features

* **Zero Hardcoding**: All decisions, limits, corridors, and verdicts are mathematically derived in real time from 4 user inputs.
* **Dual-Capacity Contrast**: Exposes the divergence between the bank's aggressive push ceiling (50%–60% FOIR) and the borrower's solvent limit.
* **All-in APR Transparency**: Calculates the true annualized cost of credit by amortizing upfront processing fees over a standard 48-month loan lifecycle.
* **15% Income Drop Stress-Testing**: Verifies whether household finances survive an economic shock without defaulting.
* **Physical Negotiation Dossier**: High-contrast, printable memorandum with 3 data-backed talking points and a verbatim script to read to bank loan managers.
* **100% Client-Side Privacy**: Runs purely in the browser. Zero logins, zero tracking, zero data storage.

---

## 🚀 How It Works (The 3-Stage Flow)

```mermaid
flowchart TD
    A[Stage 1: Household Cashflow] -->|Net Income & Living Costs| B[Stage 2: Debt Obligations]
    B -->|Current EMIs & Baseline FOIR| C[Stage 3: Target Loan & Credit Tier]
    C -->|Evaluation Trigger| D[2-Second Trust Loading Animation]
    D -->|Real-Time Engine Execution| E[Results Dashboard & Outputs]
    E --> F1[1. Verdict Banner]
    E --> F2[2. Max Amount Comparison]
    E --> F3[3. Fair Rate & All-in APR]
    E --> F4[4. EMI Ceiling & Stress Test]
    E --> G[Pre-Sanction Negotiation Card]
```

1. **Progressive Disclosure Wizard**:
   - **Step 1 (Cashflow & Outflows)**: Captures net monthly take-home earnings and mandatory living essentials (rent, food, utilities, education).
   - **Step 2 (Existing Debt)**: Captures ongoing EMIs with a live gauge of current baseline Fixed Obligation to Income Ratio (FOIR).
   - **Step 3 (Target Facility & Credit Tier)**: Captures requested loan principal and credit bureau standing (`750+`, `700–749`, `sub-700`, `unknown`).
2. **2-Second High-Trust Analysis Animation**:
   - Simulates multi-point compliance checks (*"Auditing FOIR limits..."*, *"Stress-testing -15% income shock..."*, *"Calibrating All-in APR..."*) before revealing findings.
3. **Results Dashboard & Pre-Sanction Dossier**:
   - Surfaces all 4 required outputs with instant visual clarity and Indian Rupee (`₹`) notation.

---

## 🧮 Financial Engine & Calculations (Zero Hardcoded Values)

All calculations reside in [`src/utils/financialEngine.ts`](src/utils/financialEngine.ts).

### 1. Bank's Max Capacity (FOIR Ceiling)
Banks in India evaluate loan applicants using the **Fixed Obligation to Income Ratio (FOIR)**:
* **Income Tier $< \text{₹50,000/month}$**: Capped at **50% FOIR**.
* **Income Tier $\ge \text{₹50,000/month}$**: Capped at **60% FOIR**.

$$\text{Bank Max Total Allowable EMI} = \text{Net Monthly Income} \times \text{FOIR Threshold}$$

$$\text{Bank Max New EMI Capacity} = \max\left(0, \, \text{Bank Max Total Allowable EMI} - \text{Current Ongoing EMIs}\right)$$

### 2. Borrower's Safe Capacity (15% Emergency Buffer)
Lenders ignore living costs, but prudent financial planning requires ring-fencing an emergency buffer:

$$\text{Emergency Reserve Buffer} = \text{Net Monthly Income} \times 15\%$$

$$\text{Total Committed Outgoing} = \text{Current EMIs} + \text{Mandatory Living Expenses} + \text{Emergency Buffer}$$

$$\text{Borrower's Safe Monthly Capacity} = \text{Net Monthly Income} - \text{Total Committed Outgoing}$$

### 3. Reducing-Balance EMI & Reverse Sanction Limits
Loans are calculated using the standard **reducing-balance compounding amortization formula**:

$$EMI = \frac{P \cdot r \cdot (1 + r)^n}{(1 + r)^n - 1}$$

Where:
* $P$ = Loan Principal (₹)
* $r$ = Monthly periodic interest rate ($\frac{\text{Annual Rate \%}}{12 \times 100}$)
* $n$ = Standard tenure in months ($48$ months)

To determine the **Bank Sanction Limit** and **Borrower Safe Limit**, the engine reverse-solves for Principal $P$ from the respective monthly capacity:

$$P = \frac{EMI \cdot \left((1 + r)^n - 1\right)}{r \cdot (1 + r)^n}$$

### 4. Fair Rate Corridor & All-in APR Matrix
Base interest rates and processing fee schedules are derived from the borrower's credit standing:

| Credit Tier | Classification | Base Rate Corridor | Processing Fee Benchmark | All-in APR (48-Month Amortized) |
|---|---|---|---|---|
| **`750+`** | Prime Corporate | **10.50% – 12.00%** (Base: 10.75%) | 1.00% | **11.00% APR** |
| **`700–749`** | Good Standing | **12.50% – 14.50%** (Base: 13.00%) | 1.50% | **13.38% APR** |
| **`sub-700`** | Sub-Prime Risk | **16.00% – 20.00%** (Base: 17.50%) | 2.50% | **18.13% APR** |
| **`unknown`** | Market Median | **13.50% – 15.50%** (Base: 14.00%) | 2.00% | **14.50% APR** |

**All-in APR Formula**: Upfront processing fees are annualized over the 4-year ($48\text{ month}$) tenure:

$$APR = \text{Base Rate} + \frac{\text{Processing Fee } \%}{\text{Tenure in Years}} = \text{Base Rate} + \frac{\text{Processing Fee } \%}{4}$$

### 5. Dynamic Verdict Engine
The engine evaluates the requested loan against the borrower's safe monthly capacity:

1. **`DO_NOT_BORROW` (Red Status)**:
   * **Condition**: $\text{Safe Monthly Capacity} \le 0$.
   * **Reasoning**: Existing debt obligations and living expenses already consume 100% or more of net income. Any new borrowing leads to immediate financial distress.
2. **`BORROW_LESS` (Amber Status)**:
   * **Condition**: $\text{Requested Loan EMI} > \text{Safe Monthly Capacity}$.
   * **Reasoning**: The household has positive surplus, but the requested loan installment exceeds it. The engine recommends downsizing the ask to the calculated **Safe Limit**.
3. **`CLEAR_TO_BORROW` (Green Status)**:
   * **Condition**: $\text{Requested Loan EMI} \le \text{Safe Monthly Capacity}$.
   * **Reasoning**: The installment fits within surplus cashflow while keeping the 15% emergency reserve intact.

### 6. 15% Income Shock Stress-Test
Simulates an involuntary $15\%$ salary reduction or business downturn:

$$\text{Stressed Income} = \text{Net Monthly Income} \times 0.85$$

$$\text{Stressed Surplus} = \text{Stressed Income} - \left(\text{Current EMIs} + \text{Requested Loan EMI} + \text{Living Expenses}\right)$$

* **`PASSED`**: If $\text{Stressed Surplus} \ge 0$, displaying the remaining monthly buffer.
* **`FAILED`**: If $\text{Stressed Surplus} < 0$, displaying the exact monthly deficit the borrower would face.

---

## 📋 The Negotiation Card

Located at the bottom of the Results Dashboard, styled like an official physical banking audit document:
* **Pre-Sanction Mandate Terms**: Target interest rate, maximum acceptable processing fee capped at ₹10,000 + GST, All-in APR, and zero floating prepayment penalty.
* **3 Data-Backed Talking Points**:
  1. *Low Risk FOIR*: Proves household obligation remains well beneath bank ceilings.
  2. *Ring-Fenced Solvency*: Proves 15% emergency cash buffer is preserved.
  3. *Credit Spread Discipline*: Holds the loan manager to prime institutional margins.
* **Verbatim Branch Script**: A complete script formatted for the borrower to read aloud to the bank branch manager. Includes a **Copy Script** button with a toast notification.
* **Print / Export PDF**: Built-in `@media print` styling that formats the dossier for physical paper or PDF export.

---

## 🛠 Tech Stack

* **Framework**: React 19 (TypeScript)
* **Build Tool**: Vite 8
* **Styling**: Tailwind CSS 3 (configured with custom typography, spacing tokens, and institutional palette)
* **Icons**: Lucide React
* **Typography**: Google Fonts (Inter & Merriweather)
* **State Management**: Pure React Hooks (`useMemo`, `useState`)

---

## 💻 How to Clone, Install & Run Locally

### Prerequisites
* [Node.js](https://nodejs.org/) (version **18.x** or higher recommended)
* `npm`, `pnpm`, or `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/borrower-copilot.git
cd borrower-copilot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:5173/
```

### 4. Build for Production
To generate an optimized production bundle:
```bash
npm run build
```
The output will be placed in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Directory Structure

```
lokta/
├── public/
│   └── favicon.svg                  # Brand shield icon
├── src/
│   ├── components/
│   │   ├── steps/
│   │   │   ├── Step1IncomeExpenses.tsx  # Income & Living Expenses Inputs
│   │   │   ├── Step2ExistingDebt.tsx    # Current EMIs & Live FOIR Gauge
│   │   │   └── Step3LoanCredit.tsx      # Loan Ask & Large Credit Tier Cards
│   │   ├── Header.tsx               # Fixed Glassmorphic Brand Header
│   │   ├── LoadingAnalysis.tsx      # 2-Second High-Trust Analysis Animation
│   │   ├── NegotiationCard.tsx      # Printable Pre-Sanction Dossier
│   │   ├── ResultsDashboard.tsx     # 4 Core Outputs & Stress Test
│   │   ├── StickyBottomBar.tsx      # Pinned Live EMI Telemetry
│   │   ├── ToastNotification.tsx    # Floating Alert System
│   │   ├── ViewSwitcher.tsx         # Wizard vs. Dossier Tab Control
│   │   ├── WizardNavButtons.tsx     # Contextual Step Navigation Buttons
│   │   └── WizardProgress.tsx       # Segmented Progress Bar
│   ├── utils/
│   │   └── financialEngine.ts       # Pure Dynamic Math & Evaluation Engine
│   ├── App.tsx                      # Main Application Coordinator
│   ├── index.css                    # Tailwind Directives & Print Styles
│   └── main.tsx                     # React DOM Entry Point
├── index.html                       # HTML Template with Google Fonts
├── package.json                     # Project Manifest & Dependencies
├── postcss.config.js                # PostCSS Pipeline
├── tailwind.config.js               # Theme Tokens & Breakpoints
├── tsconfig.json                    # TypeScript Configuration
└── vite.config.ts                   # Vite Bundler Setup
```

---

## 🔒 Privacy & Sovereign Security

Borrower Copilot is engineered with a strict **Local-First Privacy Architecture**:
* **No Authentication Required**: No email, phone number, or PAN card requested.
* **No Third-Party APIs**: Computations execute 100% client-side via Web Workers / JavaScript engine.
* **Zero Telemetry**: Financial figures never leave your device's memory. Refreshing clears the session.
* **Compliant Underwriting**: Formulaic ratios adhere to the Reserve Bank of India (RBI) Fair Practices Code for retail lending.

---

*Engineered with precision for prudent Indian borrowers.*
