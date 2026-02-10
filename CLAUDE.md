# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vite + React + TypeScript portfolio website for Zied RJEB, a Full Stack Developer. The site features trilingual support (French, English, Arabic), responsive design, and modern UI with glassmorphism effects.

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run typecheck` - Type-check without emitting (using tsconfig.app.json)
- `npm run preview` - Preview production build locally

## Stack & Dependencies

- **Build**: Vite with React plugin (`@vitejs/plugin-react`)
- **UI Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with PostCSS + Autoprefixer
- **Icons**: Lucide React (excluded from Vite's optimizeDeps)
- **Backend**: Supabase JS (integrated but not heavily used in current implementation)

## Architecture

### Single-File App Structure

The entire application is currently contained in `src/App.tsx`. This is a deliberate pattern for this portfolio site, not an anti-pattern to refactor. Key patterns:

- **Translations**: Inline `translations` object with `fr`, `en`, `ar` keys accessed via `t()` helper
- **State**: `currentLang` state drives all content; `isRTL` computed for Arabic RTL layout
- **Icons**: All from `lucide-react` - do not install additional icon libraries

### Styling Conventions

- Tailwind utility classes for all styling
- Custom animation in `src/index.css`: `animate-gradient` for gradient text
- RTL support via `[dir="rtl"]` and `[dir="ltr"]` attributes
- Design system uses cyan/blue/purple gradients with backdrop-blur effects

### Key Visual Patterns

- Gradient backgrounds: `bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900`
- Card style: `bg-white/5 backdrop-blur-md rounded-2xl border border-{color}-500/20`
- Hover effects: `hover:shadow-xl hover:shadow-{color}-500/20 hover:scale-105`
- Text gradients: `bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent`

## Adding Features

When modifying this app:

1. **For new content sections**: Add to `App.tsx` following existing section patterns
2. **For new translations**: Add entries to the `translations` object with all three language keys
3. **For styling**: Use existing Tailwind patterns; maintain consistent color scheme (cyan/blue/purple gradients)
4. **For icons**: Import from `lucide-react` only
