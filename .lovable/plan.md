

## Math Games & Learning Platform

### Overview
A timed math challenge platform for college/university students with arithmetic and advanced math topics, plus a simple job listings page for placement opportunities.

### Pages & Features

#### 1. Home / Landing Page
- Hero section with app name, tagline ("Sharpen your math skills"), and CTA to start playing
- Quick stats (e.g., total challenges available, topics)
- Navigation to Games and Job Listings

#### 2. Arithmetic Speed Challenge
- Timed drill with randomly generated arithmetic problems (add, subtract, multiply, divide)
- Configurable difficulty: easy (small numbers), medium, hard (large numbers, decimals)
- 60-second timer counting down
- Live score counter, streak tracker
- End-of-round summary: score, accuracy %, time per question
- "Play Again" button

#### 3. Advanced Math Challenge
- Timed problems covering: matrix operations, probability, statistics, and combinatorics
- Multiple-choice format (since answers are complex)
- Same timer/scoring mechanics as arithmetic
- Difficulty levels with progressively harder problems

#### 4. Leaderboard (Local)
- Session-based high scores stored in browser (no login needed)
- Top scores table per game mode
- Personal best tracking

#### 5. Job Listings Page
- Simple list of placement/internship opportunities
- Each listing shows: company name, role, description, type (internship/pre-placement/full-time), and external link
- Filter by type (internship vs. full-time)
- Hardcoded initial data (can be expanded later)

### Design
- Clean, modern UI with Bootstrap-inspired styling using Tailwind
- Bold colors for game UI — green for correct, red for wrong, animated timer bar
- Responsive layout for desktop and mobile
- Card-based layout for job listings

### Tech Approach
- React + TypeScript + Tailwind (Lovable stack)
- Math problem generation via JavaScript logic (random number generators, formula templates)
- Local storage for high scores
- Static job listings data (JSON array)

