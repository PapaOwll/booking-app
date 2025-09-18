# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 booking frontend application built with TypeScript, Quasar UI framework, and Vite. It's a Persian/Farsi-first application with RTL support and internationalization, designed for service booking with user authentication and admin capabilities.

## Development Commands

- **Start development server**: `npm run dev` (runs on port 3000)
- **Build for production**: `npm run build` (runs type-check and build-only in parallel)
- **Type checking**: `npm run type-check` (vue-tsc --build)
- **Lint and fix**: `npm run lint` (eslint . --fix)
- **Preview production build**: `npm run preview`

## Architecture

### Core Technologies
- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** for type safety
- **Quasar Framework** for UI components with Material Design
- **Pinia** for state management (stores pattern)
- **Vue Router** with navigation guards
- **Vue I18n** for internationalization (fa/en)
- **Vite** for build tooling with `@` alias for src directory

### Project Structure
- `src/pages/` - Route components organized by feature (auth, bookings, services, admin)
- `src/layouts/` - MainLayout and AuthLayout wrapper components
- `src/stores/` - Pinia stores (auth, bookings, services)
- `src/components/` - Reusable Vue components
- `src/router/` - Vue Router configuration with auth guards
- `src/i18n/` - Internationalization files (fa.json, en.json)
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions including API client
- `src/assets/` - Static assets, fonts, and CSS

### Authentication & Authorization
- JWT token-based authentication stored in localStorage
- Auth store manages user state and authentication status
- Router navigation guards protect authenticated and admin routes
- Route meta fields: `requiresAuth`, `requiresAdmin`, `guest`

### API Integration
- Centralized API client in `src/utils/api.ts`
- Backend API base URL configured via `VITE_API_BASE_URL` environment variable
- Default API endpoint: `http://localhost:8000/api`

### UI Framework
- Quasar components with Material Icons and FontAwesome support
- RTL layout support for Persian content
- Notify, Dialog, and Loading plugins configured globally
- Custom fonts and styling in `src/assets/`

### State Management
- Pinia stores using Composition API pattern
- Auth store: user authentication, profile management
- Bookings store: booking management and operations
- Services store: service data management

### Routing Structure
- Main routes under MainLayout (home, services, bookings, profile, admin)
- Auth routes under AuthLayout (login, register)
- Dynamic routes for service details and booking
- Admin panel with separate management pages

## Environment Configuration

The application expects a backend API server. Configure the API base URL in `.env`:
```
VITE_API_BASE_URL=http://localhost:8000/api
```