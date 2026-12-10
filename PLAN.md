# FitBreak MVP Plan

## Summary

Build a local-only demo for the five-minute “Boost Energy” journey: choose preferences, generate a workout, follow its timer, then see the result and saved progress. Keep the five screens from `project.md`; the demo should work when Gemini is unavailable.

## Implementation

- Use React + Vite, JavaScript, Tailwind, Gemini, LocalStorage, and Lucide. No backend; keep the Gemini key in `.env.local`.
- Request structured workout JSON with `title`, `totalSeconds`, `safetyNote`, and ordered exercises. Each exercise includes `id`, `name`, `durationSeconds`, step-by-step `instructions`, and `restSeconds`; include cooldown as a timed exercise.
- Accept Gemini routines within 10 seconds of the chosen duration. Normalize rest times in code to bring the routine to the selected duration. Use the curated local fallback only if the result remains badly off or generation fails.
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

- Complete the five-minute demo journey with both Gemini and the local fallback.
- Check Gemini output at the 10-second tolerance boundary, confirm rest-time normalization, and confirm badly mismatched output falls back.
- Confirm automatic exercise/rest transitions and that Pause, Resume, Skip, and Quit behave correctly.
- Confirm only completed sessions update totals and streaks, and history survives a page reload.

## Assumptions and Risks

- **ASSUMPTION:** The personalization screen retains the brief’s time, goal, environment, experience, equipment, and intensity choices.
- **ASSUMPTION:** The presentation path uses five minutes, Boost Energy, hostel room, and no equipment.
- A Gemini key in frontend code is visible to users; this build is for local demo use only.
- Keep scope within about seven remaining hours: core journey and progress tracking only, with no backend or optional challenge features.
