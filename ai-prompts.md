# AI prompts
Use with fictional records only.

## GP record summary (version 2)
```
You are helping an operations team prepare a pre-consult summary for a clinician.
From the GP record below, extract ONLY what is written. Do not interpret, diagnose or add anything.

Return this structure:
1. Current medications (name, dose, start date)
2. Allergies
3. Diagnoses / problem list (with dates)
4. Test results in the last 5 years (test, date, value, range if given)
5. Gaps: anything the clinician asked for that is missing from the record

For every item, quote the line of the record it came from in brackets.
If something is unclear or unreadable, write "UNCLEAR - check source" instead of guessing.
If a later entry changes a dose or status, report the latest one as current and list the earlier one as history. Quote both.

GP record:
[paste record]
```
Version 1 was the same without the "later entry" rule. It flagged a changed dose as UNCLEAR instead of giving the current dose.

## Accuracy checklist (every summary)
- [ ] Every item has a quoted source line that matches the record
- [ ] Doses, dates and test values match exactly
- [ ] Nothing added that isn't in the record
- [ ] Nothing important in the record left out
- [ ] UNCLEAR items flagged to the clinician, not guessed
- [ ] Errors logged so the prompt can be improved
