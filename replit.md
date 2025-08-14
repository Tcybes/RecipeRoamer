# Overview

This is a recipe discovery and cooking video platform built with a React frontend and Express backend. The application allows users to browse recipes by category, search for specific dishes, view detailed recipe instructions, watch cooking videos, and manage favorite recipes. It features a modern, responsive design using shadcn/ui components and Tailwind CSS.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling
- **Routing**: Wouter for client-side routing with simple path-based navigation
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Component Structure**: 
  - Page components for main routes (Home, Recipe Detail, Not Found)
  - Reusable UI components (Header, Footer, Recipe Cards, etc.)
  - Feature-specific components (Featured Video, Newsletter, Categories)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Vite integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with structured error responses

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (configured but using in-memory storage currently)
- **Schema**: Type-safe schema definitions with Zod validation
- **Migrations**: Drizzle Kit for database schema management
- **Data Models**: Recipes, Categories, and Videos with proper relationships

## Component System
- **Design System**: shadcn/ui components with consistent theming
- **Styling Strategy**: Utility-first CSS with Tailwind
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA labels and semantic HTML structure
- **Form Handling**: React Hook Form with Zod resolvers for validation

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18+ with TypeScript support
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icons
- **Utilities**: clsx and tailwind-merge for className management

## Backend Dependencies
- **Server Framework**: Express.js with TypeScript
- **Database**: 
  - Drizzle ORM for type-safe database operations
  - PostgreSQL as the target database (via @neondatabase/serverless)
  - pg and connect-pg-simple for session management
- **Development Tools**: 
  - tsx for TypeScript execution
  - Vite for frontend build and development server integration

## Build and Development Tools
- **Build System**: Vite for frontend bundling and development server
- **TypeScript**: Full TypeScript configuration with path mapping
- **Package Management**: npm with package-lock.json
- **Development Workflow**: Hot reload in development with production build optimization
- **Deployment**: esbuild for server bundling and static asset generation

## Third-Party Services
- **Database Hosting**: Configured for Neon (PostgreSQL cloud service)
- **Asset Management**: External image URLs for recipe images
- **Font Loading**: Google Fonts integration
- **Development Tools**: Replit integration for cloud development environment