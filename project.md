# BreakFit: Local Workout Generator for Busy Students

## 1. Project Overview

**Project name:** BreakFit
**Tagline:** Small breaks. Better health.
**Category:** Fitness, Health and Wellness, Productivity

BreakFit is a local micro-fitness platform for busy students who struggle to keep an exercise routine because of their academic schedules. It generates short, personalised workouts based on available time, fitness goal, experience level, equipment and environment. The aim is to make fitness achievable even with only 5 to 15 minutes to spare.

## 2. Problem Statement

Students spend long hours attending classes, studying, coding and preparing for exams. Common problems:

- Lack of time to visit gyms
- Long hours of sitting and inactivity
- Difficulty keeping a consistent routine
- Not knowing which exercises suit the available time
- Traditional workout plans taking too long
- Few workouts that suit small spaces without equipment

BreakFit adapts workouts to the student's schedule instead of asking students to change their schedule.

## 3. Proposed Solution

Short, personalised routines that can be done during study breaks, between classes or in a hostel room, with instructions, durations, rest intervals and a workout timer.

## 4. How It Works

1. **Select time:** 5, 10 or 15 minutes.
2. **Select goal:** boost energy, stay active, improve flexibility or build strength.
3. **Select environment:** study desk, hostel room, home or gym.
4. **Set preferences:** experience (beginner, intermediate, advanced), equipment (none or available), intensity.
5. **Generate workout.**
6. **Complete workout** by following the instructions and timer.
7. **Track progress** on the dashboard.

Example, 5-minute energy break (1 minute each): marching in place, standing stretches, bodyweight squats, arm circles, gentle cooldown.

## 5. Core Features

### Local Workout Generator
The main feature. It uses time, goal, experience, location, equipment and intensity tags to select a personalised routine from the local exercise library.

### Exercise Instructions
Name, image or visual demonstration, step-by-step instructions, duration or repetitions, and rest time.

### Smart Workout Timer
Countdown, automatic transitions, rest intervals, pause and resume, and a completion notification.

### Progress Tracker
Completed workouts, active minutes, weekly activity, streaks and frequently selected goals.

### Daily Challenges (optional)
For example: a 5-minute movement break, 20 squats, a 3-minute stretch, or three activity breaks in a day. Users can earn badges and keep streaks.

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| JavaScript | Application logic |
| Tailwind CSS | Styling |
| Local rule-based generator | Workout generation |
| LocalStorage | History and progress |
| Lucide React | Icons |

No computer vision, webcam, OpenCV, MediaPipe or custom ML model. No backend for the first prototype.

## 7. Local Routine Generation

Example request: a 10-minute beginner workout to improve flexibility, in a hostel room, with no equipment.

The local generator filters tagged exercises by time, goal, location, experience, equipment and intensity. It uses each exercise's duration, set count and rest time to fill the selected routine length. If there is no exact match, it relaxes intensity first and goal second, and tells the user which filter changed.

The predefined exercise database is the only source of movements.

**Safety:** suggest safe, age-appropriate exercises and never present them as medical or rehabilitation advice.

No API key or backend is required for routine generation.

## 8. Screens

1. **Landing:** branding, tagline, problem, key features, Start Now button.
2. **Personalisation:** time, goal, level, environment, equipment, intensity.
3. **Generated workout:** exercise cards with durations, instructions, demonstrations and Start Workout.
4. **Active workout:** current exercise, instructions, countdown, progress, pause, resume, next.
5. **Summary and dashboard:** completed exercises, duration, completion status, active minutes, history, weekly activity.

## 9. Design Direction

A modern, premium fitness-tech look: dark charcoal background, neon lime accent, clean typography, rounded cards, minimal layouts, smooth animations, clear illustrations, and responsive on desktop and mobile. It should feel like a professional startup, not a basic college project.

## 10. MVP Scope

**Essential:** landing page, personalisation, local routine generation, instructions, working timer, completion screen, local progress tracking.

**Optional:** daily challenges, badges, weekly analytics, motivational messages, leaderboard.

**Avoid:** authentication, complex backends, social features and anything unnecessary.

## 11. Timeline (8 hours)

| Time | Work |
|---|---|
| 0:00–0:45 | Setup and GitHub |
| 0:45–1:30 | Planning and UI mockup |
| 1:30–2:30 | Design system and landing page |
| 2:30–3:15 | Personalisation |
| 3:15–4:30 | Rule-based routine generation |
| 4:30–5:45 | Exercise cards and timer |
| 5:45–6:45 | Summary and progress tracking |
| 6:45–8:00 | Testing and demo preparation |

## 12. Demo Flow

1. Introduce the problem.
2. Open BreakFit.
3. Choose 5 minutes, Boost Energy, Hostel Room, No Equipment.
4. Generate a workout.
5. Demonstrate the timer and complete the workout.
6. Show the updated dashboard.

Show a working user journey, not static screens.

## 13. Pitch

"BreakFit is a local micro-fitness platform designed for busy students. We recognise that students spend long hours studying and often struggle to find time for physical activity. FitBreak adapts to their schedules by generating personalised 5, 10 and 15-minute workouts based on their fitness goals, available time and environment. By making fitness simple, flexible and accessible, FitBreak helps students build healthier habits one short break at a time."

## 14. Development Preferences

- Built with Codex on Windows, VS Code, PowerShell, Git and GitHub
- Step-by-step instructions with exact terminal commands
- Beginner-friendly explanations
- Modular, maintainable code
- Working features, not static UI
- Polished, professional design
- No unnecessary complexity
- Commit to GitHub regularly

**Main objective:** a working, visually impressive BreakFit prototype with reliable local workout generation.
