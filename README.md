# BreakFit

BreakFit builds short movement routines from a local exercise library. It applies your time, goal, location, experience, equipment, and intensity preferences, then fits exercise sets and short rests to the selected duration. Workouts and progress stay in this browser's LocalStorage; there is no backend or API key.

## Setup (Windows PowerShell)

Requirements: Node.js 20.19+ or 22.12+ and npm.

```powershell
cd C:\Users\ACER\FitBreak
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To create a production build:

```powershell
npm run build
```

## Demo script

1. On the landing page, choose **Start Now**.
2. Keep the defaults for the five-minute demo: **Boost energy**, **Hostel room**, **Beginner**, **None**, and **Low** intensity. Try other choices to show personalization.
3. Choose **Generate workout**. The local generator matches exercise tags to your preferences. If no exact match exists, it relaxes intensity first, then goal, and tells you which filter was relaxed.
4. Review the exercise cards, instructions, safety note, and time breakdown. Exercise sets, rests, and cooldown add up to the selected duration.
5. Choose **Start workout**. Show **Pause**, **Resume**, and **Skip**. Exercise, rest, and cooldown phases advance automatically; the timer catches up after a background tab returns. Stop if pain occurs.
6. Finish the timer normally to save the workout once. **Quit workout** ends an unfinished session without counting it.
7. Open the completion summary and dashboard to see saved workouts, active minutes, weekly activity, and history. Refreshing the page keeps progress in that browser. The dashboard has an empty-history state before any workout is completed.

## Notes

- Routine generation runs locally and requires no API key.
- Progress belongs to this browser profile and device. Clearing site data removes it.
- The workouts are for general activity, not medical advice. Stop if you feel pain.
