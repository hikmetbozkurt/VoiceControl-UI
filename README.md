# Voice-Controlled Truck Configuration

A React + TypeScript web application for configuring trucks using voice commands.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## How to Use

1. Click "Enable Voice Control"
2. Allow microphone access
3. Click the microphone button to start listening
4. Speak commands to control the UI
5. Say "STOP" to turn off voice control

## Voice Commands

### Cab Type
- "cab day" → Day Cab
- "cab mid roof" → Sleeper (Mid-Roof)
- "cab high roof" → Sleeper (High-Roof)

### Axle Configuration
- "axle four two" → 4×2
- "axle six two" → 6×2
- "axle six four" → 6×4
- "axle eight four" → 8×4

### Engine Power
- "engine three twenty" → 320 HP
- "engine three eighty" → 380 HP
- "engine four twenty" → 420 HP
- "engine five hundred" → 500 HP

### Transmission
- "transmission manual" → Manual (12-speed)
- "transmission AMT" → AMT (12-speed)
- "transmission automatic" → Automatic (Allison)

### Wheelbase
- "wheelbase three point two" → 3.2 m
- "wheelbase three point six" → 3.6 m
- "wheelbase three point nine" → 3.9 m
- "wheelbase four point two" → 4.2 m

### Color
- "color white" → Arctic White
- "color gray" → Graphite Gray
- "color red" → Fire Red
- "color blue" → Deep Blue

## Features

- **Continuous Voice Control**: Click once to start, mic stays active
- **Real-time Updates**: Dropdowns update as you speak
- **Voice Stop Command**: Say "STOP" to disable mic
- **Manual Controls**: All dropdowns work manually as fallback
- **JSON Preview**: See configuration in real-time

## Tech Stack

- React 18
- TypeScript
- Vite
- Web Speech API (Chrome's built-in speech recognition)

