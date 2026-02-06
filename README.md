# Angular TST

Nowoczesna aplikacja Angular z enterprise architecture.

## Architektura

- **Angular 19+** - najnowsza wersja z Signals
- **Standalone Components** - bez NgModules
- **Feature-based Structure** - modułowa organizacja kodu
- **SCSS** - z BEM naming convention
- **Jest** - unit testing framework
- **Lazy Loading** - optymalizacja bundle size

## Struktura projektu

```
src/
├── app/
│   ├── core/              # Singleton services, guards, interceptors
│   ├── shared/            # Reusable components, directives, pipes
│   └── features/          # Lazy-loaded feature modules
├── styles/                # Global SCSS architecture
└── environments/          # Environment configurations
```

## Polecenia

```bash
# Instalacja zależności
npm install

# Uruchomienie dev server
npm start

# Build produkcyjny
npm run build

# Testy
npm test

# Testy w trybie watch
npm run test:watch

# Linting
npm run lint
```

## Konwencje

- **TypeScript**: strict mode, bez `any`
- **Styling**: SCSS z BEM naming
- **State Management**: Services z Signals
- **Routing**: Feature-based lazy loading
- **Testing**: Jest z coverage

## Path Aliases

```typescript
@core/*      -> src/app/core/*
@shared/*    -> src/app/shared/*
@features/*  -> src/app/features/*
@environments/* -> src/environments/*
```
