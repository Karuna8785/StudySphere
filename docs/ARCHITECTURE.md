# StudySphere Architecture

## Color System
- **Blush Rose (`#F7D5DC`)**: Soft surface accents, active sidebar item, badges, cards.
- **Deep Plum (`#4B2C35`)**: Primary text, sidebar background, primary buttons, charts.

## Layering
- `src/types/`: Strict TypeScript models for all 10 modules.
- `src/services/`: Pure domain engines (PDF extraction, extractive summary, RAG-style Q&A, quiz generation, SM-2 flashcards, study planner, analytics, gamification, notifications).
- `src/context/`: Unified React context with `localStorage` persistence.
- `src/modules/`: Modular UI pages for each of the 10 core StudySphere modules.
