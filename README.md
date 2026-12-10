# FitBreak

FitBreak creates short, preference-based movement breaks for students. It uses Gemini when configured and falls back to a local exercise library when Gemini is unavailable. Workouts and progress stay in this browser's LocalStorage; there is no backend.

## Setup (Windows PowerShell)

Requirements: Node.js 20.19+ or 22.12+ and npm.

```powershell
cd C:\Users\ACER\FitBreak
npm install
```

Gemini is optional. To enable it, create `.env.local` in the project root and add your own Google AI Studio key:

```text
VITE_GEMINI_API_KEY=your_api_key_here
```

Restart Vite after changing the key. This is a local demo: a key used in a browser app can be seen by its user. If you leave the key unset, FitBreak uses the local generator.

Start the app:

```powershell
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To create a production build:

```powershell
npm run build
```

## Demo script

1. On the landing page, choose **Start now**.
2. Keep the defaults for the five-minute demo: **Boost energy**, **Hostel room**, **Beginner**, **None**, and **Low** intensity. Try other choices to show personalization.
3. Choose **Generate workout**. With a working Gemini key, the plan uses Gemini. If the key is absent or the request fails validation, times out, or is unavailable, the page shows a notice and displays a matching local workout.
4. Review the exercise cards, instructions, safety note, and time breakdown. The total includes movement, rest, and cooldown.
5. Choose **Start workout**. Show **Pause**, **Resume**, and **Next**. Exercise, rest, and cooldown phases advance automatically; the timer catches up after a background tab returns. The safety note says to stop if pain occurs.
6. For the dashboard demo, finish the timer normally. The completion summary appears and the completed workout is saved once. **Quit workout** ends an unfinished session without counting it.
7. Choose **View your dashboard** to show total workouts, active minutes, weekly activity, current streak, favourite goal, and history. Refreshing the page keeps saved progress in that browser. The dashboard also has an empty-history state before any workout is completed.

## Notes

- Gemini generation requires `VITE_GEMINI_API_KEY`; local workout generation does not.
- Progress belongs to this browser profile and device. Clearing site data removes it.
- The workouts are for general activity, not medical advice. Stop if you feel pain.
