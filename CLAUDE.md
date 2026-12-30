# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Chas Rogers's site, `chasrogers.net`: a profile page at `/` and one page per app, such as `/coregulation-journal`. Forked from the [devportfolio](https://github.com/RyanFitzgerald/devportfolio) template (Astro, Tailwind CSS v4).

## Tech Stack

- **Astro**: Static site generator
- **Tailwind CSS v4**: Utility-first CSS framework using the new @tailwindcss/vite plugin
- **TypeScript**: For type-safe configuration
- **Tabler Icons**: Icon library

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

The profile page follows a component-based architecture with its content centralized in `src/config.ts`:

- **Components** (`src/components/`): Individual Astro components for each section (Hero, About, Projects, Experience, Education, Header, Footer)
- **Main Layout** (`src/pages/index.astro`): Single-page layout that imports all components
- **Configuration** (`src/config.ts`): Single source of truth for all content and customization

### Key Architectural Decisions

1. **Single Configuration File**: All content is managed through `src/config.ts` to make customization simple
2. **Conditional Rendering**: Sections automatically hide if their data is removed from the config
3. **Component Independence**: Each section is a self-contained component that reads from the config
4. **Accent Color System**: Single `accentColor` in config propagates throughout the site via CSS custom properties

## App pages

- `src/layouts/AppPage.astro` is the shared design. Each app is one file in `src/pages/` that passes its text, colors, and images to the layout; its images are in `src/assets/apps/`.
- **Add an app:** copy `src/pages/coregulation-journal.astro`, change the values, and add the app to `projects` in `src/config.ts`. Art for the top area goes in the `band` slot and is optional.
- Icon and price come from the App Store at build time (`src/lib/appStore.ts`). `fallback` holds the saved copies used when that lookup fails.
- Screenshots are 1320 x 2868 with a status bar and no Dynamic Island, which the layout draws.
- App pages use scoped CSS and Nunito, not Tailwind.

## Important Implementation Details

- The site uses Tailwind CSS v4 with the Vite plugin configuration
- No linting or testing framework is currently configured
- All components are in `.astro` format (not React/Vue/etc)
- The project uses IBM Plex Mono font loaded from Google Fonts
- Social links in the config are all optional and will conditionally render

## Working with Components

When modifying components:
1. Components read directly from the imported `siteConfig` object
2. Use Tailwind utility classes for styling
3. Maintain the existing monospace font aesthetic and dark colors (the profile page has no light mode)
4. Use Tabler Icons for consistency with existing icons

## Configuration Structure

The `src/config.ts` exports a `siteConfig` object with these sections:
- Basic info: name, title, description, accentColor
- Social links: email, linkedin, twitter, github (all optional)
- aboutMe: string (blank lines separate paragraphs)
- skills: string[]
- projects: array of {name, description, link, skills}
- experience: array of {company, title, dateRange, bullets (optional)}
- education: array of {school, degree, dateRange (optional), achievements (optional)}