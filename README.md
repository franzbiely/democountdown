# Ryori Demo Countdown Timer

A modern, attractive countdown timer web app built with Next.js, TypeScript, and TailwindCSS for Ryori booth demonstrations.

## Features

- ⏰ **Customizable Timer**: Set any countdown duration in minutes and seconds
- 🎮 **Full Controls**: Start, pause, resume, and reset functionality
- ⚙️ **Settings Panel**: Easy-to-use modal for time configuration with presets
- 💾 **Persistent Storage**: Saves your last countdown value using localStorage
- 🎨 **Modern UI**: Professional design with Ryori brand colors and smooth animations
- 📱 **Responsive**: Works perfectly on both mobile and desktop devices
- ✨ **Smooth Animations**: Fade-in effects, number counting animations, and glowing effects

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Set Timer**: Click "Settings" to configure your countdown duration
2. **Start Demo**: Click "Start Demo" to begin the countdown
3. **Control**: Use Pause/Resume and Reset buttons as needed
4. **Live Mode**: When the timer reaches zero, it displays "Demo is Live! 🚀"

## Customization

The app uses Ryori brand colors:
- **Primary Red**: `#e63946`
- **Dark Background**: `#1d1d1f`
- **Clean White**: `#ffffff`

You can modify colors in `tailwind.config.js` and `app/globals.css`.

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **React Hooks** for state management
- **localStorage** for persistence

## Project Structure

```
app/
├── components/
│   ├── Countdown.tsx      # Main countdown component
│   └── SettingsModal.tsx  # Settings panel modal
├── globals.css            # Global styles and Tailwind imports
├── layout.tsx            # Root layout component
└── page.tsx              # Main page component
```

## License

MIT License - feel free to use for your own projects!
