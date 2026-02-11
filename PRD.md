# Product Requirements Document (PRD)

## Product Name

**Splitter – Trip Fuel Split Calculator**

## Overview

Splitter is a lightweight web-based calculator that helps groups (friends, students, colleagues) fairly split trip fuel costs. Users enter trip and vehicle details such as distance, mileage, fuel price, and number of people. The product instantly calculates the total fuel cost and how much each person should pay, with a clean, copyable summary that can be shared via WhatsApp or text.

The product focuses on **speed, fairness, and shareability** with zero login required.

---

## Problem Statement

When people travel together, calculating fuel expenses is often confusing, inconsistent, or disputed. Most people either estimate roughly or rely on one person to do the math, leading to unfair splits or awkward conversations.

Users need a **simple, trusted, and transparent** way to calculate and share trip fuel costs.

---

## Goals & Objectives

* Enable quick and accurate fuel cost splitting
* Remove ambiguity and disputes around who owes what
* Provide a shareable, copy-friendly breakdown
* Work seamlessly on mobile and desktop

### Success Metrics

* Time to calculate split < 30 seconds
* ≥ 90% successful calculations without error
* High copy/share usage (Copy Summary button)

---

## Target Users

* Friends on road trips
* College students commuting together
* Office colleagues carpooling
* Vehicle owners who want fair reimbursement

---

## Core User Flow

1. User opens the website
2. Enters trip details (distance, mileage, fuel price, people)
3. Sets split rules (include owner or not, rounding)
4. Clicks **Calculate Split**
5. Views total cost and per-person cost
6. Copies and shares summary via WhatsApp/Text

---

## Functional Requirements

### Inputs

* **Distance (km)** – numeric, required
* **Mileage (km/l)** – numeric, required
* **Fuel Price (₹/l)** – selectable (Petrol/Diesel) or custom
* **Number of People** – integer ≥ 1
* **Include Owner** – checkbox
* **Rounding Option** – e.g. round to ₹1

### Calculations

* Fuel required = Distance / Mileage
* Total fuel cost = Fuel required × Fuel price
* Per-person cost = Total cost / number of people

---

## Output Requirements

### On-screen Results

* Total fuel cost
* Each person pays (highlighted)

### Copyable Text Output

```
TRIP COST SPLIT
---------------
Total Cost: ₹322.2
Distance: 120 km
Mileage: 40 km/l
Fuel Price: ₹107.4/l
People: 3

SPLIT:
Each person pays: ₹107
(3 people paying including owner)
```

* One-click **Copy Summary** button
* Optimized formatting for WhatsApp and SMS

---

## Non-Functional Requirements

* Mobile-first responsive design
* Fast load time (< 1s on 4G)
* No login or account required
* Offline-capable (optional future enhancement)

---

## UI / UX Guidelines

* Minimal, calm layout (cream background)
* Monospace fonts for numeric clarity
* Clear hierarchy: inputs → calculate → results
* Large CTA button for Calculate Split

Reference styles:

* Font: Inter + Mono
* Background: #F4EFEA
* Text color: #383838
* Tailwind-based utility classes

---

## Edge Cases & Validation

* Prevent division by zero
* Validate numeric-only inputs
* Handle rounding correctly
* Graceful empty/error states

---

## Future Enhancements

* Save past trips
* Split by unequal contribution
* Multi-vehicle trips
* Currency selection
* PWA / offline support

---

## Out of Scope (v1)

* User accounts
* Payments or wallets
* Expense history syncing
