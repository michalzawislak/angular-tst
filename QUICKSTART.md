# Quick Start Guide

## Pierwsze uruchomienie

### 1. Sprawdź czy wszystko działa

```bash
# Build projektu
npm run build

# Uruchomienie testów
npm test
```

### 2. Uruchom development server

```bash
npm start
```

Aplikacja będzie dostępna pod adresem: `http://localhost:4200`

### 3. Zaloguj się

Użyj danych testowych (mock API):
- **Email:** admin&#64;example.com
- **Hasło:** password

## Struktura projektu

```
src/
├── app/
│   ├── core/              # Singleton services (auth, API, layout)
│   ├── shared/            # Współdzielone komponenty (sidebar, search)
│   └── features/          # Moduły funkcjonalne (auth, dashboard)
├── styles/                # Globalne style SCSS
└── environments/          # Konfiguracja środowisk
```

## Kluczowe technologie

- **Angular 19+** - najnowsza wersja z Signals
- **Standalone Components** - bez NgModules
- **SCSS z BEM** - skalowalne stylowanie
- **Jest** - unit testing
- **Mock API** - development bez backendu

## Dostępne komendy

```bash
npm start              # Dev server (localhost:4200)
npm run build          # Production build
npm test               # Uruchom testy
npm run test:watch     # Testy w trybie watch
```

## Co dalej?

1. Przeczytaj [ARCHITECTURE.md](ARCHITECTURE.md) - szczegółowy opis architektury
2. Zobacz [README.md](README.md) - dokumentacja projektu
3. Dodaj swoją pierwszą feature zgodnie z instrukcjami w ARCHITECTURE.md

## Stan projektu

✅ Skonfigurowany Angular 19 z Signals  
✅ Routing z lazy loading  
✅ Autentykacja z guards  
✅ Mock API layer  
✅ Dashboard layout z menu i search  
✅ Login page  
✅ Testy jednostkowe  
✅ Architektura SCSS (BEM + variables)  
✅ TypeScript strict mode  

Projekt jest gotowy do rozwoju! 🚀
