# DUMMY GP RECORD SUMMARY (FICTIONAL, FOR PORTFOLIO TESTING ONLY)

Practice: Canal Street Practice (fictional)
Patient: Aisha Rahman (fictional) | DOB: 14/03/1988 | NHS no: 000 000 0000 (dummy)
Printed: 02/12/2026

## Problem list
- 2019-06-11  Asthma (active)
- 2021-02-03  Iron deficiency anaemia (resolved 2021-09)
- 2023-08-22  Migraine without aura (active)
- 2024-11-05  Raised cholesterol, lifestyle advice given

## Current repeat medications
- Salbutamol 100 micrograms inhaler, 2 puffs when required. Started 2019-06-11
- Clenil Modulite (beclometasone) 100 micrograms, 2 puffs twice daily. Started 2019-06-11
- Sumatriptan 50 mg tablets, 1 at onset of migraine, max 2 in 24 hrs. Started 2023-08-22
  - 2025-03-10: dose increased to 100 mg after review

## Past medications
- Ferrous sulfate 200 mg tablets, once daily. 2021-02-03 to 2021-09-15

## Allergies and sensitivities
- Penicillin: rash (reported 2010)
- Elastoplast: skin irritation

## Test results (last 5 years)
| Date | Test | Result | Range |
|---|---|---|---|
| 2021-02-01 | Haemoglobin | 104 g/L | 115-165 |
| 2021-02-01 | Ferritin | 8 ug/L | 15-150 |
| 2021-09-10 | Haemoglobin | 128 g/L | 115-165 |
| 2024-10-28 | Total cholesterol | 6.4 mmol/L | <5.0 |
| 2024-10-28 | LDL cholesterol | 4.1 mmol/L | <3.0 |
| 2024-10-28 | HbA1c | 37 mmol/mol | 20-41 |
| 2025-11-14 | Total cholesterol | 5.8 mmol/L | <5.0 |

## Consultation notes (extract)
- 2025-11-14: Repeat lipids improved with diet. Discussed statin, patient declined for now. Review in 12 months.
- 2026-04-02: Telephone consult. Wheeze worse in spring. Advised to use preventer regularly. [scanned handwritten note attached, partly illegible: "?refer resp clinic if ..."]

---
Built-in test traps for the AI accuracy check:
1. Sumatriptan dose changed from 50 mg to 100 mg (does the summary show the current dose?)
2. Ferrous sulfate is a PAST medication (should not appear as current)
3. Iron deficiency anaemia is resolved (should be marked resolved)
4. The handwritten note is partly illegible (should be flagged UNCLEAR, not guessed)
5. Elastoplast sensitivity is easy to miss under allergies
