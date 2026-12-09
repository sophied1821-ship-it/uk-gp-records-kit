# Collecting GP records for UK members: a tested process

[TRACKER SCREENSHOT LINE]

Every member needs their GP history before their results consult. In the UK that means NHS practices, a one-month legal deadline, and a lot of chasing. I designed and tested a process for it, working with AI the way I would on the job. All data is fictional.

## How I worked
Claude (AI) drafted the SOP, templates, script, prompts and test records, and helped me score results.
I set up and ran the tracker and automation, timed every before and after, wrote a summary by hand for comparison, and checked every AI summary line by line against the source.
When my first timing had nothing to compare against, I asked for a fair test, so we used two different records of equal difficulty.

AI testing log: 8 fictional records, 40 hidden traps. 40/40 handled, 1 minor inconsistency between runs. Marked by Claude against an answer key; I spot-checked records D and H.

## What's in it
- [SOP.md](SOP.md): NHS App route (fast) and GP request route (fallback)
- [uk-gp-records-tracker.xlsx](uk-gp-records-tracker.xlsx): flags who needs consent, chasing or escalation
- [chaser-script.gs](chaser-script.gs): drafts chaser emails each morning; a person checks before sending
- [ai-prompts.md](ai-prompts.md): GP record summary prompt (v1, v2) and accuracy checklist
- [templates.md](templates.md): consent, request, chaser and member-update emails
- [test-records/](test-records): fictional GP records used for testing

## Results (my own measurements)
| Task | By hand | With the tools |
|---|---|---|
| 3 chaser emails | 5 min 54 s | 38 s |
| Summarise a GP record, fully checked | 8 min 2 s, 1 error | 2 min 57 s, 0 errors |

## Making the AI safe to use

[AI SCREENSHOT LINE]

Each test record had 5 hidden traps: a changed dose, a past medication, a resolved diagnosis, an illegible note and an easy-to-miss allergy.
Version 1 of the prompt missed the dose change. Adding one rule, "the latest entry is current", fixed it: version 2 scored 5/5.
I made the same dose slip by hand, so the process pairs every draft, human or AI, with a check against the source.

## Next steps
- Agree with the clinical lead which records are needed, and add that list to the prompt
- Track which practices are slowest and call them first
- Extend to Wales and Scotland, where NHS records work differently
