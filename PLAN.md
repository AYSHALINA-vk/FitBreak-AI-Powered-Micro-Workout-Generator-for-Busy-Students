# BreakFit MVP Plan

## Summary

Build a local-only demo for the five-minute “Boost Energy” journey: choose preferences, generate a workout, follow its timer, then see the result and saved progress. Keep the five screens from `project.md`; generation uses the local tagged exercise library.

## Implementation

- Use React + Vite, JavaScript, Tailwind, LocalStorage, and Lucide. No backend or API key.
- Generate an ordered routine from exercise IDs, durations, sets, instructions, and rests. The sum of exercise time and rests equals the selected time.
- Filter by goal, location, experience, equipment and intensity. If there is no match, relax intensity first, then goal, and show the user a note.
- Use low-impact, beginner-safe defaults, a concise stop-if-pain message, and no medical or rehabilitation claims. Show exercises with Lucide icons and simple diagrams.
- Automatically advance from exercise to rest to the next exercise. Keep Pause, Resume, Skip, and Quit controls. Save workout history and progress in LocalStorage.
- Only completed sessions add workout and active-minute totals; incomplete sessions remain in history. One completed session on a local calendar day earns that day’s streak.
- Include generation and timer recovery states, plus empty history and dashboard states. Exclude optional challenges, badges, and leaderboards.

## Project Guidance Files

Create `AGENTS.md` with these rules:

- Read `project.md` and `PLAN.md` first.
- Do one step at a time; keep components small and explain changes simply.
- Provide PowerShell commands.
- Never read out, print, or commit `.env.local`.
- Run `npm run build` after each step.
- Do not commit or push; the user will do that.

## Acceptance Checks

- Complete the five-minute demo journey using the local exercise generator.
- Confirm each preference filter is applied, intensity and goal relax in order, and exercise plus rest time totals the selected duration.
- Confirm automatic exercise/rest transitions and that Pause, Resume, Skip, and Quit behave correctly.
- Confirm only completed sessions update totals and streaks, and history survives a page reload.

## Assumptions and Risks

- **ASSUMPTION:** The personalization screen retains the brief’s time, goal, environment, experience, equipment, and intensity choices.
- **ASSUMPTION:** The presentation path uses five minutes, Boost Energy, hostel room, and no equipment.
- Routine generation uses no API keys and runs entirely in the browser.
- Keep scope within about seven remaining hours: core journey and progress tracking only, with no backend or optional challenge features.
