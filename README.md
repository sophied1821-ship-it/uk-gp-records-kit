# Collecting GP records for UK members: a tested process

![Tracker](screenshots/tracker.png)

Every member needs their GP history before their results consult. In the UK that means NHS practices, a one-month legal deadline, and a lot of chasing. I built and tested a process for it. All data is fictional.

## What I built
- SOP: NHS App route (fast) and GP request route (fallback)
- Google Sheet tracker that flags who needs consent, chasing or escalation 
- Apps Script that drafts chaser emails each morning. A person checks before sending 
- AI prompt that summarises a GP record and quotes its source for every line 

## Files
- [SOP.md](SOP.md): the step-by-step process
- [templates.md](templates.md): consent, request, chaser and member-update emails
- [ai-prompts.md](ai-prompts.md): summary prompt v1 and v2, plus the accuracy checklist
- [uk-gp-records-tracker.xlsx](uk-gp-records-tracker.xlsx): tracker with dummy data
- [chaser-script.gs](chaser-script.gs): Google Apps Script (creates drafts, never sends)
- [test-records/](test-records): fictional GP records used for testing

## Results
| Task | By hand | With the tools |
|---|---|---|
| 3 chaser emails | 5 min 54 s | 38 s |
| Summarise a GP record, fully checked | 8 min 2 s, 1 error | 2 min 57 s, 0 errors |

The summary test used two different records of equal difficulty, so neither had an advantage.

## How I made the AI safe to use

![AI v1 vs v2](screenshots/ai-v1-v2.png)

Each test record had 5 hidden traps (changed dose, past medication, resolved diagnosis, illegible note, easy-to-miss allergy).
Version 1 of the prompt missed the dose change. I added one rule, "the latest entry is current", and version 2 scored 5/5. 
I made the same dose slip by hand. So the process pairs every draft, human or AI, with a check against the source.

How I built this
I used Claude to draft the SOP, templates, script and test records, the way I'd use AI on the job. My part: setting up and running the tracker and automation, timing every before and after, scoring the AI against the traps, spotting the dose error, choosing the fix and re-testing, and designing the fair comparison. All numbers are my own measurements.
