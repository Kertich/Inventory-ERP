# Inventory ERP Frontend Architecture

This directory follows a feature-first + shared-primitives architecture:

- `app/`: Next.js App Router pages, route groups, layouts, route-level boundaries
- `features/`: domain modules (`auth`, `inventory`, `orders`, `warehouse`, `crm`, ...)
- `components/`: reusable shared UI building blocks and layout shells
- `hooks/`: app-wide reusable hooks
- `lib/`: framework-agnostic utilities, configs, constants
- `services/`: API abstractions and mock service implementations
- `stores/`: global Zustand stores
- `types/`: shared TypeScript contracts
- `config/`: app-level static configuration (site, navigation, permissions)
- `styles/`: shared style layers (themes, animation helpers)
- `mock-data/`: static datasets used by mock services
